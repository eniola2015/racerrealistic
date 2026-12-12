@echo off
cd /d "%~dp0"
where python >nul 2>&1
if errorlevel 1 (
 echo Python is not installed. Use VS Code Live Server instead.
 pause
 exit /b 1
)
start "Velocity server" cmd /k python -m http.server 8765 --bind 127.0.0.1
timeout /t 2 /nobreak >nul
start "" http://127.0.0.1:8765/index.html
