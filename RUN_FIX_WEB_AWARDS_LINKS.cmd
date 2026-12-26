@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0FIX_WEB_AWARDS_LINKS.ps1"
echo.
pause
