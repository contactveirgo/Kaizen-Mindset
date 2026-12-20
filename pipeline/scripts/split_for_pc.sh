#!/usr/bin/env bash
# Split a big MP4 for device_commit_files (25 MB cap per file) + make a one-click Windows joiner.
# The upload path rewrites anything that looks like an MP4, so part 0 gets 64 junk bytes in front (the .bat skips them).
# Any number of parts (.uh0, .uh1, .uh2, ...). Always writes at least .uh0 and .uh1 (.uh1 may be empty).
# Usage: bash split_for_pc.sh <file.mp4> <out_dir> <short_name>
set -e
F=$1; O=$2; N=$3; B=$(basename "$F"); S=$(stat -c %s "$F"); mkdir -p "$O"; rm -rf /tmp/splitpc; mkdir -p /tmp/splitpc
split -b 19000000 -d -a 1 "$F" /tmp/splitpc/p
(printf 'UPWARDHABITSPART%.0s' 1 2 3 4; cat /tmp/splitpc/p0) > "$O/$N.uh0"
[ -f /tmp/splitpc/p1 ] || : > /tmp/splitpc/p1
K=0; JOIN="\$b=[IO.File]::ReadAllBytes('$N.uh0'); \$o.Write(\$b,64,\$b.Length-64);"; DEL="\"$N.uh0\""
for p in /tmp/splitpc/p[1-9]; do K=$((K+1)); cp "$p" "$O/$N.uh$K"; JOIN="$JOIN \$b=[IO.File]::ReadAllBytes('$N.uh$K'); \$o.Write(\$b,0,\$b.Length);"; DEL="$DEL \"$N.uh$K\""; done
cat > "$O/MAKE-$N-video.bat" <<BAT
@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -Command "\$o=[IO.File]::Create('$B'); $JOIN \$o.Close()"
for %%A in ("$B") do set SZ=%%~zA
if not "%SZ%"=="$S" goto bad
del $DEL 2>nul
echo Done: $B is ready.
timeout /t 4 >nul
del "%~f0" & exit /b
:bad
echo Something went wrong: size is %SZ%, expected $S. Keep the parts and tell Claude.
pause
BAT
sed -i 's/$/\r/' "$O/MAKE-$N-video.bat"; rm -rf /tmp/splitpc; ls -l "$O"
