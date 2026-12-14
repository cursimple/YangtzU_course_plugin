$ErrorActionPreference = 'Stop'
node (Join-Path $PSScriptRoot 'pack-plugin.mjs')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
