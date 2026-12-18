$ErrorActionPreference = 'Continue'
Set-Location 'D:/spideyy/ui ux/VBRND'
$env:URL = 'http://127.0.0.1:4193'
$env:SW = '1'
node scripts/shot-recon.mjs 2>&1 | Select-Object -Last 12