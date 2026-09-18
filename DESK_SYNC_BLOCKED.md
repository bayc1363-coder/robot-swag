# Desk sync blocked in this executor

This subagent does **not** have `cursor` MCP (`ListMachines` / `CopyFromBox` / `CopyToBox`) or `Shell` with `machineId`, so it could not edit `C:\Users\bocst\projects\robot-swag` on DESKTOP `3f0c1d3a-4375-46d4-9d47-641c121f2488` directly.

## Box work is done

Mirror at `/workspace/robot-swag` (+ `/workspace/robot-swag-research/SIZING.md`).

Tarball: `/tmp/robot-swag-unitree-align.tgz`

## Parent: one-shot desk apply

1. `CopyFromBox` `/tmp/robot-swag-unitree-align.tgz` → `C:\Users\bocst\projects\robot-swag-unitree-align.tgz` on machineId `3f0c1d3a-4375-46d4-9d47-641c121f2488`
2. Desk Shell: `powershell -NoProfile -File C:\Users\bocst\projects\robot-swag\apply-unitree-align.ps1`  
   (or extract tgz first so the script lands, then run it — script expects the tgz at `C:\Users\bocst\projects\robot-swag-unitree-align.tgz`)
3. Smoke (desk):
   - http://127.0.0.1:43180/
   - http://127.0.0.1:43180/shop
   - http://127.0.0.1:43180/shop?platform=unitree-g1
4. Do **not** kill :43147 (Frame Lab).

## Box smoke already green (port 43181)

| Path | Code |
| --- | --- |
| `/` | 200 (Unitree G1 + R1 + Universal present) |
| `/shop` | 200 |
| `/shop?platform=unitree-g1` | 200 (Signal Collar + Fleet Badge) |
| `/shop?platform=unitree-r1` | 200 |
| `/shop?platform=universal` | 200 |
| `/shop?platform=Unitree%20G1` | 200 (alias) |
| `/product/signal-collar` | 200 |
| `/product/fleet-badge` | 200 |
| `/drop` | 200 |
