@echo off
cd /d "%~dp0"
echo ============================================================
echo  Cedar Click - deploy to https://cedarclick.netlify.app
echo ============================================================
echo.
echo IMPORTANT: close any window running "npm run dev".
echo Windows blocks the deploy while the .next folder is in use.
echo.

echo Closing stray Node processes that may lock the .next folder...
taskkill /F /IM node.exe >nul 2>&1
echo.

echo Cleaning old build output...
if exist ".next" rmdir /s /q ".next" 2>nul
if exist ".netlify\.next" rmdir /s /q ".netlify\.next" 2>nul
if exist ".netlify\static" rmdir /s /q ".netlify\static" 2>nul

echo Running production build...
call npm run build
if errorlevel 1 goto build_failed

echo.
echo Linking this folder to the cedarclick site...
call npx --yes netlify-cli@latest unlink >nul 2>&1
call npx --yes netlify-cli@latest link --id 522b332e-6c65-44e1-bec1-79a601a71ffe
if errorlevel 1 goto link_failed

echo.
echo Deploying to production...
call npx --yes netlify-cli@latest deploy --prod
if errorlevel 1 goto deploy_failed

echo.
echo Live checks:
curl -s -o nul -w "home page: %%{http_code}\n" https://cedarclick.netlify.app/
curl -s -o nul -w "verification file: %%{http_code}\n" https://cedarclick.netlify.app/google1ab7400cf65ca469.html
curl -s -o nul -w "robots.txt: %%{http_code}\n" https://cedarclick.netlify.app/robots.txt
curl -s -o nul -w "sitemap.xml: %%{http_code}\n" https://cedarclick.netlify.app/sitemap.xml
goto end

:build_failed
echo.
echo ERROR: The production build failed. See the messages above.
goto end

:link_failed
echo.
echo ERROR: Could not link the site. Run this first, then try again:
echo   npx netlify-cli login
goto end

:deploy_failed
echo.
echo ERROR: Netlify deploy failed. See the message above.
echo If it still says "Failed publishing static content":
echo   1. Restart Windows, then run this script again before opening
echo      anything else (Windows file locks are released on restart).
echo   2. Or use the Netlify Git build instead - it runs on Linux and
echo      does not have this problem.
goto end

:end
echo.
echo Done. Press any key to close this window.
pause >nul
