# GitHub Upload Script for Phishing Link Detector
# This script will help you upload your project to GitHub

Write-Host "=======================" -ForegroundColor Cyan
Write-Host "GitHub Setup Wizard" -ForegroundColor Cyan
Write-Host "=======================" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
$gitInstalled = $null -ne (Get-Command git -ErrorAction SilentlyContinue)

if (-not $gitInstalled) {
    Write-Host "❌ Git is not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Git first:" -ForegroundColor Yellow
    Write-Host "1. Go to: https://git-scm.com/download/win" -ForegroundColor White
    Write-Host "2. Download and install Git for Windows" -ForegroundColor White
    Write-Host "3. Run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "OR use the GitHub website method (see SETUP.md)" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit
}

Write-Host "✅ Git is installed!" -ForegroundColor Green
Write-Host ""

# Get GitHub username
Write-Host "Step 1: GitHub Account" -ForegroundColor Cyan
$username = Read-Host "Enter your GitHub username"

# Get repository name
Write-Host ""
Write-Host "Step 2: Repository Name" -ForegroundColor Cyan
$repoName = Read-Host "Enter repository name (default: phishing-link-detector)"
if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "phishing-link-detector"
}

Write-Host ""
Write-Host "=======================" -ForegroundColor Cyan
Write-Host "Setup Summary:" -ForegroundColor Cyan
Write-Host "Username: $username" -ForegroundColor White
Write-Host "Repository: $repoName" -ForegroundColor White
Write-Host "=======================" -ForegroundColor Cyan
Write-Host ""

$confirm = Read-Host "Continue? (Y/N)"
if ($confirm -ne "Y" -and $confirm -ne "y") {
    Write-Host "Setup cancelled." -ForegroundColor Yellow
    exit
}

Write-Host ""
Write-Host "🚀 Setting up Git repository..." -ForegroundColor Green

# Navigate to project directory
Set-Location "E:\phishing-link-detector"

# Initialize Git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Phishing Link Detector"

# Add remote
$repoUrl = "https://github.com/$username/$repoName.git"
git remote add origin $repoUrl

# Set main branch
git branch -M main

Write-Host ""
Write-Host "=======================" -ForegroundColor Cyan
Write-Host "Almost Done!" -ForegroundColor Cyan
Write-Host "=======================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Go to GitHub and create a new repository:" -ForegroundColor White
Write-Host "   https://github.com/new" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Name it: $repoName" -ForegroundColor White
Write-Host "3. DON'T initialize with README (we already have one)" -ForegroundColor White
Write-Host "4. Click 'Create repository'" -ForegroundColor White
Write-Host ""
Write-Host "5. Then run this command to push:" -ForegroundColor White
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "You may be prompted for your GitHub credentials." -ForegroundColor Yellow
Write-Host ""

$pushNow = Read-Host "Push to GitHub now? (Y/N)"
if ($pushNow -eq "Y" -or $pushNow -eq "y") {
    Write-Host ""
    Write-Host "Pushing to GitHub..." -ForegroundColor Green
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Success! Your project is now on GitHub!" -ForegroundColor Green
        Write-Host ""
        Write-Host "View it at: https://github.com/$username/$repoName" -ForegroundColor Cyan
    } else {
        Write-Host ""
        Write-Host "⚠️  Push failed. You may need to:" -ForegroundColor Yellow
        Write-Host "1. Create the repository on GitHub first" -ForegroundColor White
        Write-Host "2. Configure your Git credentials" -ForegroundColor White
        Write-Host "3. Try running: git push -u origin main" -ForegroundColor White
    }
}

Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Add project to your resume (see NEXT-STEPS.md)" -ForegroundColor White
Write-Host "2. Test the live site at: https://$username.github.io/$repoName/" -ForegroundColor White
Write-Host "3. Add topics/tags to your repository" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to exit"
