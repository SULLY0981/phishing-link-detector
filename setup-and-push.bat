@echo off
echo ========================================
echo Setting up Git Repository
echo ========================================
echo.

REM Check if Git is installed
where git >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git is not installed on Windows!
    echo.
    echo Please install Git first:
    echo 1. Go to: https://git-scm.com/download/win
    echo 2. Download and install Git for Windows
    echo 3. Restart PowerShell
    echo 4. Run this script again
    echo.
    pause
    exit /b 1
)

echo Git found! Setting up repository...
echo.

REM Initialize repository
git init
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to initialize git repository
    pause
    exit /b 1
)

REM Configure user
git config user.name "Ali Baobaid"
git config user.email "alibaobaid98@gmail.com"

REM Add all files
git add .
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to add files
    pause
    exit /b 1
)

REM Commit
git commit -m "Initial commit: Phishing Link Detector - URL security analysis tool"
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to commit
    pause
    exit /b 1
)

REM Set branch to main
git branch -M main

REM Add remote
git remote add origin https://github.com/SULLY0981/phishing-link-detector.git
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: Remote might already exist, trying to continue...
    git remote set-url origin https://github.com/SULLY0981/phishing-link-detector.git
)

echo.
echo ========================================
echo Repository setup complete!
echo ========================================
echo.
echo Now pushing to GitHub...
echo You will be prompted for:
echo   Username: SULLY0981
echo   Password: [Your GitHub Token]
echo.
pause

git push -u origin main

if %ERRORLEVEL% EQ 0 (
    echo.
    echo ========================================
    echo SUCCESS! Your project is on GitHub!
    echo ========================================
    echo.
    echo View it at: https://github.com/SULLY0981/phishing-link-detector
    echo.
) else (
    echo.
    echo ========================================
    echo Push failed. Common issues:
    echo ========================================
    echo 1. Make sure you created the repository on GitHub first
    echo 2. Verify your token has 'repo' permissions
    echo 3. Check your internet connection
    echo.
    echo Try running manually:
    echo   git push -u origin main
    echo.
)

pause
