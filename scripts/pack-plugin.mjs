import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = join(root, "plugin-packages", "yangtzeu-eams");
const output = join(root, "dist");
const locales = ["zh-CN", "zh-TW", "en"];
const screenshots = ["home", "grades"];
const marker = "var RELEASE_IMAGE_DATA = {};";

async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const children = await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesIn(path) : [path];
  }));
  return children.flat().sort();
}

async function writeChecksums(directory) {
  const checksums = {};
  for (const file of await filesIn(directory)) {
    const path = relative(directory, file).replaceAll("\\", "/");
    if (path === "checksums.json" || path === "signature.json" || path.endsWith(".DS_Store")) continue;
    checksums[path] = createHash("sha256").update(await readFile(file)).digest("hex");
  }
  await writeFile(join(directory, "checksums.json"), JSON.stringify({ algorithm: "SHA-256", files: checksums }, null, 2) + "\n");
}

await mkdir(output, { recursive: true });
const work = await mkdtemp(join(output, ".pack-"));
try {
  const stage = join(work, "files");
  await cp(source, stage, { recursive: true, filter: (path) => !path.endsWith(".DS_Store") && !path.endsWith(".gitkeep") });
  const manifest = JSON.parse(await readFile(join(stage, "manifest.json"), "utf8"));
  const page = join(stage, manifest.home.page);
  const html = await readFile(page, "utf8");
  if (!html.includes(marker)) throw new Error("Plugin home page is missing its image bundle marker");

  const imageData = {};
  for (const locale of locales) {
    for (const name of screenshots) {
      const key = `assets/releases/${locale}/${name}.webp`;
      const bytes = await readFile(join(stage, key));
      if (bytes.toString("ascii", 0, 4) !== "RIFF" || bytes.toString("ascii", 8, 12) !== "WEBP") {
        throw new Error(`Invalid WebP screenshot: ${key}`);
      }
      imageData[key] = `data:image/webp;base64,${bytes.toString("base64")}`;
    }
  }
  await writeFile(page, html.replace(marker, `var RELEASE_IMAGE_DATA = ${JSON.stringify(imageData)};`));
  // Pack each image once. The sandboxed host displays the inline copy.
  await rm(join(stage, "assets", "releases"), { recursive: true });
  await rm(join(stage, "signature.json"), { force: true });
  await Promise.all([writeChecksums(source), writeChecksums(stage)]);

  const filename = `yangtzeu-eams-${manifest.version}.zip`;
  const zip = join(work, filename);
  if (process.platform === "win32") {
    execFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command",
      "$ErrorActionPreference = 'Stop'\n" +
      "Add-Type -AssemblyName System.IO.Compression.FileSystem\n" +
      "[System.IO.Compression.ZipFile]::CreateFromDirectory($env:CURSIMPLE_PLUGIN_STAGE, $env:CURSIMPLE_PLUGIN_ZIP)"],
    { env: { ...process.env, CURSIMPLE_PLUGIN_STAGE: stage, CURSIMPLE_PLUGIN_ZIP: zip }, stdio: "inherit" });
  } else {
    execFileSync("zip", ["-9qXDr", zip, "."], { cwd: stage, stdio: "inherit" });
  }
  await rename(zip, join(output, filename));
  const release = { filename, name: filename, version: manifest.version };
  await writeFile(join(output, "manifest.json"), JSON.stringify(release, null, 2) + "\n");
  console.log(join(output, filename));
} finally {
  await rm(work, { recursive: true, force: true });
}
