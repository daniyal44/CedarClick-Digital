@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Cedar Click - One-Click GitHub Publish

set "REMOTE_URL=https://github.com/daniyal44/CedarClick-Digital.git"
set "COMMIT_MSG=Update Cedar Click website"
set "RUN_BUILD=N"
if /I "%~1"=="--build" set "RUN_BUILD=Y"

echo ============================================================
echo  Cedar Click - one-click GitHub publish
echo ============================================================
echo Target repo : %REMOTE_URL%
echo Project dir : %CD%
echo.
echo This run will:
echo   - verify the Cedar Click project
echo   - configure origin automatically
echo   - commit pending changes with the default message
echo   - reconcile remote history automatically if needed
echo   - push directly to GitHub
echo.
if /I "%RUN_BUILD%"=="Y" (
  echo Build validation: ENABLED
) else (
  echo Build validation: SKIPPED for one-click speed
  echo Run "github.bat --build" to validate before pushing.
)
echo.

where git >nul 2>nul
if errorlevel 1 goto nogit

git rev-parse --is-inside-work-tree >nul 2>nul
if errorlevel 1 goto norepo

:: Website-specific checks.
if not exist "package.json" goto wrongfolder
if not exist "next.config.mjs" goto wrongfolder
if not exist "pages\index.jsx" goto wrongfolder
if not exist "data\site.js" goto wrongfolder
if not exist "components\Seo.jsx" goto wrongfolder
if not exist "data\services\index.js" goto wrongfolder

for /f "delims=" %%B in ('git symbolic-ref --short HEAD 2^>nul') do set "BRANCH=%%B"
if not defined BRANCH goto detached

set "GIT_NAME="
for /f "delims=" %%N in ('git config user.name 2^>nul') do set "GIT_NAME=%%N"
if not defined GIT_NAME goto noidentity
set "GIT_EMAIL="
for /f "delims=" %%E in ('git config user.email 2^>nul') do set "GIT_EMAIL=%%E"
if not defined GIT_EMAIL goto noidentity

git remote get-url origin >nul 2>nul
if errorlevel 1 goto addremote

set "CURRENT_REMOTE="
for /f "delims=" %%R in ('git remote get-url origin 2^>nul') do set "CURRENT_REMOTE=%%R"
if /I "%CURRENT_REMOTE%"=="%REMOTE_URL%" goto remoteok

echo Updating origin from:
echo   %CURRENT_REMOTE%
echo To:
echo   %REMOTE_URL%
git remote set-url origin "%REMOTE_URL%"
if errorlevel 1 goto remoteconfigfail
goto remoteok

:addremote
echo Configuring origin...
git remote add origin "%REMOTE_URL%"
if errorlevel 1 goto remoteconfigfail

:remoteok
echo Repository : %CD%
echo Branch     : %BRANCH%
echo Remote     : %REMOTE_URL%
echo.

echo Pending changes:
git status --short
echo.

set "BEHIND="
set "AHEAD="
git fetch origin "%BRANCH%" >nul 2>nul
if not errorlevel 1 (
  for /f "delims=" %%C in ('git rev-list --count HEAD..origin/%BRANCH% 2^>nul') do set "BEHIND=%%C"
  for /f "delims=" %%D in ('git rev-list --count origin/%BRANCH%..HEAD 2^>nul') do set "AHEAD=%%D"
)

git status --porcelain > "%TEMP%\cedar_click_status.txt"
for %%A in ("%TEMP%\cedar_click_status.txt") do if %%~zA==0 goto no_local_changes

:: ------------------------------------------------------------------
:: Optional production build validation
:: ------------------------------------------------------------------
if /I "%RUN_BUILD%"=="N" goto build_skipped
where node >nul 2>nul
if errorlevel 1 goto nonode
where npm >nul 2>nul
if errorlevel 1 goto nonpm

echo Node version:
node -v
echo npm version:
npm -v
echo.

if not exist "node_modules\next" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 goto installfail
  echo.
)

echo Running production build...
echo.
call npm run build
if errorlevel 1 goto buildfail
echo.
echo Build passed.
goto build_done

:build_skipped
echo Build validation skipped.
echo.

:build_done
:: ------------------------------------------------------------------
:: Stage, protect and commit
:: ------------------------------------------------------------------
echo Staging changes...
git add -A
if errorlevel 1 goto stagefail

:: Never commit build output, even if previously tracked.
git rm -r --cached .next >nul 2>nul
git rm -r --cached dist >nul 2>nul

git diff --cached --quiet
if not errorlevel 1 goto no_local_changes

set "SENSITIVE="
for /f "delims=" %%F in ('git diff --cached --name-only') do (
  echo %%F | findstr /I /R "\.env$ \.env\.local$ \.env\.production$ \.env\.development$ \.pem$ \.key$ credentials id_rsa secret" >nul && set "SENSITIVE=%%F"
)
if defined SENSITIVE (
  echo.
  echo ERROR: A potentially sensitive file is staged: %SENSITIVE%
  echo Unstaging everything for safety. Add the file to .gitignore or remove it.
  git restore --staged .
  goto sensitive
)

echo.
echo Committing: %COMMIT_MSG%
git commit -m "%COMMIT_MSG%"
if errorlevel 1 goto commitfail

goto sync

:no_local_changes
if defined BEHIND if not "%BEHIND%"=="0" if "%AHEAD%"=="0" goto fastforward
if defined AHEAD if not "%AHEAD%"=="0" goto sync
if not defined BEHIND goto sync
echo No changes to publish.
goto done

:fastforward
echo Local branch is behind remote. Fast-forwarding...
git pull --ff-only origin "%BRANCH%"
if errorlevel 1 goto pullfail
echo Local branch updated. Nothing new to push.
goto done

:sync
if not defined BEHIND goto push
if "%BEHIND%"=="0" goto push

echo.
echo Remote has newer commits. Reconciling automatically...
echo Local project files will be kept as the current version.
echo Remote commit history is preserved; no force push.
echo.
git merge origin/%BRANCH% --allow-unrelated-histories -s ours -m "Merge remote repository history into Cedar Click rebuild"
if errorlevel 1 goto mergefail

:push
echo.
echo Pushing to origin %BRANCH%...
git push -u origin "%BRANCH%"
if not errorlevel 1 goto success

echo.
echo Push was rejected. Fetching remote and retrying safely...
git fetch origin "%BRANCH%" >nul 2>nul
if errorlevel 1 goto pushfail

set "BEHIND2="
for /f "delims=" %%C in ('git rev-list --count HEAD..origin/%BRANCH% 2^>nul') do set "BEHIND2=%%C"
if not defined BEHIND2 goto pushfail
if "%BEHIND2%"=="0" goto pushfail

git merge origin/%BRANCH% --allow-unrelated-histories -s ours -m "Merge remote repository history into Cedar Click rebuild"
if errorlevel 1 goto mergefail

git push -u origin "%BRANCH%"
if errorlevel 1 goto pushfail

:success
echo.
echo SUCCESS: Cedar Click was pushed to GitHub.
echo Repo   : %REMOTE_URL%
echo Branch : %BRANCH%
echo.
pause
exit /b 0

:done
echo.
echo Finished. Nothing needed to be pushed.
pause
exit /b 0

:nogit
echo ERROR: Git is not installed or is not available in PATH.
echo Install Git from https://git-scm.com/ and run this file again.
pause
exit /b 1

:norepo
echo ERROR: This folder is not a Git repository.
echo Open the project folder that contains the .git directory and try again.
pause
exit /b 1

:wrongfolder
echo ERROR: This does not look like the Cedar Click Next.js project.
echo Missing one of: package.json, next.config.mjs, pages\index.jsx,
echo data\site.js, components\Seo.jsx or data\services\index.js.
echo Run github.bat from the project root.
pause
exit /b 1

:detached
echo ERROR: The repository is in a detached HEAD state.
echo Check out a branch before publishing, for example: git switch main
pause
exit /b 1

:noidentity
echo ERROR: Git user.name or user.email is not configured.
echo Run these once, then try again:
echo   git config --global user.name "Your Name"
echo   git config --global user.email "you@example.com"
pause
exit /b 1

:remoteconfigfail
echo ERROR: Could not configure the origin remote.
echo Check your Git installation and network access, then try again.
pause
exit /b 1

:nonode
echo ERROR: Node.js is not installed or is not in PATH.
echo Install Node.js 20.9 or newer from https://nodejs.org/
echo Or push without build validation: github.bat
pause
exit /b 1

:nonpm
echo ERROR: npm is not installed or is not in PATH.
echo Install Node.js 20.9 or newer from https://nodejs.org/
echo Or push without build validation: github.bat
pause
exit /b 1

:installfail
echo ERROR: npm install failed. Nothing was committed or pushed.
pause
exit /b 1

:buildfail
echo ERROR: The production build failed. Nothing was committed or pushed.
echo Fix the build errors, then run github.bat again.
echo To push without build validation, run github.bat without --build.
pause
exit /b 1

:stagefail
echo ERROR: Staging failed. Check the messages above.
pause
exit /b 1

:sensitive
echo.
echo Publish cancelled. No commit was created and nothing was pushed.
pause
exit /b 1

:commitfail
echo ERROR: Commit failed. Check the Git identity messages above.
pause
exit /b 1

:pullfail
echo ERROR: Fast-forward failed. The histories may have diverged.
echo Run this manually, then try again:
echo   git pull --rebase origin %BRANCH%
pause
exit /b 1

:mergefail
echo ERROR: Automatic reconciliation failed. Nothing was force-pushed.
echo Resolve manually with:
echo   git merge origin/%BRANCH% --allow-unrelated-histories
pause
exit /b 1

:pushfail
echo ERROR: Push failed. Nothing was force-pushed.
echo Common causes:
echo  - Authentication: sign in to GitHub or update your credential manager.
echo  - Branch protection: confirm you can push to this branch.
echo  - Network: check your connection and try again.
pause
exit /b 1
