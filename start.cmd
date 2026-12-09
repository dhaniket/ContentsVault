@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 24.12 or later, then run this file again. & pause & exit /b 1)
node --env-file-if-exists=.env src/server.ts
if errorlevel 1 pause
