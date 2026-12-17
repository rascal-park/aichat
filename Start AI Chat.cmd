@echo off
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to start AI Chat.
  pause
  exit /b 1
)
node.exe launch.mjs
if errorlevel 1 pause
