# CurSimple · Yangtze University academic plugin

[简体中文](README.md) · [繁體中文](README_zh-TW.md) · [English](README_EN.md)

Import your Yangtze University EAMS timetable into CurSimple. The plugin home page provides student records, grades, study plans, credit progress, and exam information. Use your Yangtze University account and follow the academic system’s prompts for the ATrust gateway and university sign-in. You need a network connection that can reach the academic system.

## Install and import a timetable

1. Search for Yangtze University in the CurSimple plugin market or download the ZIP from [Releases](https://github.com/cursimple/YangtzU_course_plugin/releases) and import it from the Plugins screen.
2. Open the academic system import option in the timetable, select Yangtze University, and sign in.
3. Open the correct semester and check the courses, weeks, periods, and rooms before confirming. If the page offers multiple study plans, select the timetable you need and tap **Upload timetable**. Use the same action if automatic import keeps waiting.

## Plugin home

Open **Plugin home** from the installed plugin card. Sign in to query the available sections. If an automatic query returns an incomplete result, choose the filters on the academic page and use **Save current query**. The plugin saves the last successful result and its timestamp separately for each account and reads the local copy on reopening. The cache is encrypted and can be cleared from the home page. On compatible CurSimple versions, queries continue after you leave the page. Background refresh pauses when a session expires and resumes after sign-in.

**Plugin settings** can hide empty midday or evening rows in timetables imported by this plugin that match the university’s eight-row period layout. Rows with classes remain visible. For compatible timetables from older plugin versions, confirm the source in Plugin settings to enable the controls.

## 1.0.42 screenshots

These screenshots show the plugin home and grades screens in 1.0.42 using sample data. The package includes localized screenshots so release-note images are available offline.

<img src="plugin-packages/yangtzeu-eams/assets/releases/en/home.webp" alt="Plugin home" width="250">
<img src="plugin-packages/yangtzeu-eams/assets/releases/en/grades.webp" alt="Grades" width="250">

## Build and test locally

```sh
npm ci
npm test
npm run pack
```

The installable ZIP and the market’s `manifest.json` are written to `dist/`. The packer embeds images from `assets/releases/` into the plugin home page and recalculates package checksums. On Windows, `scripts/pack-plugin.ps1` runs the same packer.

For a login or import issue, include the CurSimple version, plugin version, and affected screen. Remove names, student IDs, and other personal data before posting in [Issues](https://github.com/cursimple/YangtzU_course_plugin/issues). This project is licensed under the [MIT License](LICENSE).
