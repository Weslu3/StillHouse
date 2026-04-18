@echo off
title Stopping StillHouse Background System
echo Stopping StillHouse background processes...
echo.

:: Forcibly stop the background Node server processes
taskkill /F /IM node.exe >nul 2>&1

echo.
echo The system has been completely stopped!
timeout /t 3 >nul
exit
