@echo off
cd /d "%~dp0"
echo ============================================================
echo  Cedar Click - build + deploy to cedarclicks.netlify.app
echo ============================================================
echo.

node -v
if errorlevel 1 goto no_node

echo Running production build...
call npm run build
if errorlevel 1 goto build_failed

echo.
echo Deploying to Netlify...
echo First run: log in to Netlify in the browser, then choose the
echo existing "cedarclicks" site. Do not create a new site.
echo.
call npx --yes netlify-cli@latest deploy --prod
if errorlevel 1 goto deploy_failed

echo.
echo SUCCESS - checking live verification file:
curl -s -o nul -w "verification file HTTP status: %%{http_code}\n" https://cedarclicks.netlify.app/google1ab7400cf65ca469.html
curl -s -o nul -w "robots.txt HTTP status: %%{http_code}\n" https://cedarclicks.netlify.app/robots.txt
echo.
echo If status is 200, click Verify in Google Search Console.
goto end

:no_node
echo.
echo ERROR: Node.js was not found. Install Node.js 20 or newer
echo from https://nodejs.org, restart the computer, and run this again.
goto end

:build_failed
echo.
echo ERROR: The production build failed. The error messages are above.
goto end

:deploy_failed
echo.
echo ERROR: Netlify deploy failed. The error messages are above.
goto end

:end
echo.
echo Press any key to close this window.
pause >nul
