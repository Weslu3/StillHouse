@echo off
echo Starting StillHouse System...

:: Navigate to the project directory
cd /d "%~dp0"

:: Start the Node servers (Frontend + Backend)
start cmd /k "npm run dev"

:: Wait 5 seconds to give the server time to start up
timeout /t 5 /nobreak >nul

:: Open your default web browser to the application
start http://localhost:5173

echo System launched! You can close this small window.
exit
