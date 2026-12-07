@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Cedar Click - Local Development

echo ==========================================
echo  Cedar Click - local development
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 goto nonode
where npm >nul 2>nul
if errorlevel 1 goto nonpm

if not exist "package.json" goto wrongfolder

if not exist "node_modules\next" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 goto installfail
  echo.
)

echo Starting the Next.js development server...
echo Open http://localhost:3000 after it starts.
echo Press Ctrl+C to stop the server.
echo.
call npm run dev
pause
exit /b 0

:nonode
echo ERROR: Node.js is not installed or is not in PATH.
echo Install Node.js 20.9 or newer from https://nodejs.org/
pause
exit /b 1

:nonpm
echo ERROR: npm is not installed or is not in PATH.
echo Install Node.js 20.9 or newer from https://nodejs.org/
pause
exit /b 1

:wrongfolder
echo ERROR: package.json was not found.
echo Run start.bat from the Cedar Click project root.
pause
exit /b 1

:installfail
echo ERROR: npm install failed. Check the messages above.
pause
exit /b 1
