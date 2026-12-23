@echo off
setlocal
set "browser=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%browser%" set "browser=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if not exist "%browser%" (
  start "" "%~dp0Neon Eclipse.html"
  exit /b
)
start "" "%browser%" --user-data-dir="%LOCALAPPDATA%\NeonEclipse\EdgeProfile" --no-first-run --no-default-browser-check --use-angle=d3d11 --force_high_performance_gpu --start-maximized "%~dp0Neon Eclipse.html"
