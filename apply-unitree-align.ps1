# Apply Unitree G1/R1 catalog alignment to desk robot-swag and bounce :43180 only.
$ErrorActionPreference = "Stop"
$machineHint = "3f0c1d3a-4375-46d4-9d47-641c121f2488"
$dest = "C:\Users\bocst\projects\robot-swag"
$tgz = "C:\Users\bocst\projects\robot-swag-unitree-align.tgz"
$research = "C:\Users\bocst\projects\robot-swag-research"

if (-not (Test-Path $tgz)) { throw "Missing $tgz — CopyFromBox /tmp/robot-swag-unitree-align.tgz first" }
if (-not (Test-Path $dest)) { throw "Missing storefront tree $dest" }

# Extract overlay (tar paths start with robot-swag/ and robot-swag-research/)
New-Item -ItemType Directory -Force -Path $research | Out-Null
tar -xzf $tgz -C "C:\Users\bocst\projects"
Write-Output "Extracted overlay into C:\Users\bocst\projects"

# Confirm key files
@(
  "$dest\src\lib\products.ts",
  "$dest\src\components\brand\platform-grid.tsx",
  "$dest\src\app\shop\page.tsx",
  "$research\SIZING.md"
) | ForEach-Object {
  if (-not (Test-Path $_)) { throw "Missing after extract: $_" }
  Write-Output "OK $_"
}

# Kill ONLY listeners on 43180 (leave Frame Lab :43147 alone)
$pids = @(Get-NetTCPConnection -LocalPort 43180 -State Listen -ErrorAction SilentlyContinue |
  Select-Object -ExpandProperty OwningProcess -Unique)
Write-Output ("Kill PIDs on 43180: " + (($pids | ForEach-Object { "$_" }) -join ","))
foreach ($procId in $pids) {
  if ($procId -and $procId -ne 0) {
    Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
  }
}
Start-Sleep -Seconds 2

# Start Next on 43180
Set-Location $dest
$env:PORT = "43180"
Start-Process -FilePath "npm" -ArgumentList "run","dev","--","--hostname","0.0.0.0","--port","43180" -WorkingDirectory $dest -WindowStyle Hidden
Write-Output "Started npm run dev on :43180 — smoke http://127.0.0.1:43180/ and /shop?platform=unitree-g1"
