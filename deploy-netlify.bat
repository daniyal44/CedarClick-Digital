@echo off
setlocal
title Cedar Click - Netlify Deploy
cd /d "%~dp0"

echo ============================================================
echo  Cedar Click - build + deploy to cedarclicks.netlify.app
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install it from https://nodejs.org
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 goto failed
)

echo Running production build...
call npm run build
if errorlevel 1 goto failed

echo.
echo Deploying to Netlify...
echo   - First run: your browser will ask you to log in to Netlify.
echo   - When it asks which site, choose the existing "cedarclicks" site.
echo     Do NOT create a new site.
echo.
call npx --yes netlify-cli@latest deploy --prod
if errorlevel 1 goto failed

echo.
echo Checking the verification file on the live site...
curl -s -o nul -w "google verification file HTTP status: %%{http_code}\n" https://cedarclicks.netlify.app/google1ab7400cf65ca469.html
curl -s -o nul -w "robots.txt HTTP status: %%{http_code}\n" https://cedarclicks.netlify.app/robots.txt

echo.
echo ============================================================
echo  Done.
echo  If the verification file shows 200, go to Google Search
echo  Console and click Verify.
echo ============================================================
pause
exit /b 0

:failed
echo.
echo Build or deploy failed. Read the error above.
pause
exit /b 1
