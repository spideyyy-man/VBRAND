$ErrorActionPreference = 'Continue'
Set-Location 'D:/spideyy/ui ux/VBRND'
$env:URL = 'http://127.0.0.1:4193'
node scripts/lcp.mjs 2>&1
node scripts/cls-floor.mjs 2>&1