# ============================================================
# Julius Kampmann Portfolio – Deployment Script
# ============================================================
#
# This script automates:
#   1. Committing and pushing local changes to GitHub
#   2. Initializing & fetching the repo on the remote VPS (without overriding ssl/)
#   3. Building and starting the Docker container on port 8080
#   4. Modifying the host Nginx config to proxy to port 8080
#   5. Testing and reloading Nginx on the host
#
# Usage:
#   .\deploy-portfolio.ps1 -Message "Your commit message"
# ============================================================

param(
    [string]$Message = "Deploying portfolio changes via Antigravity"
)

# Set error action to stop on critical failures
$ErrorActionPreference = "Stop"

Write-Host "`n=== 1. Staging and committing changes locally ===" -ForegroundColor Cyan
git add .
# Check if there are changes to commit before doing so
$gitStatus = git status --porcelain
if ($gitStatus) {
    git commit -m $Message
    Write-Host "Committed changes: $Message" -ForegroundColor Green
} else {
    Write-Host "No changes to commit locally." -ForegroundColor Yellow
}

Write-Host "`n=== 2. Pushing to GitHub (main) ===" -ForegroundColor Cyan
git push origin main
Write-Host "Pushed to origin main." -ForegroundColor Green

Write-Host "`n=== 3. Executing Remote Deployment on VPS via SSH ===" -ForegroundColor Cyan
$remoteCommands = @"
set -e
echo "--> Checking/Initializing repository in ~/julius-k"
mkdir -p ~/julius-k
cd ~/julius-k

if [ ! -d .git ]; then
    git init
    git remote add origin https://github.com/JuliusK24/julius-k.git
fi

echo "--> Fetching and resetting to origin/main"
git fetch origin main
git reset --hard origin/main

echo "--> Building and starting Docker container"
# Using docker-compose (v1) available on host
docker-compose up --build -d

echo "--> Checking Host Nginx configuration"
NGINX_CONF="/etc/nginx/sites-available/kampmannjulius.de"
if [ -f "\$NGINX_CONF" ]; then
    if grep -q "proxy_pass http://127.0.0.1:8000;" "\$NGINX_CONF"; then
        echo "--> Updating host Nginx reverse proxy from port 8000 to port 8080"
        sed -i 's/proxy_pass http:\/\/127.0.0.1:8000;/proxy_pass http:\/\/127.0.0.1:8080;/g' "\$NGINX_CONF"
        
        echo "--> Testing and reloading Nginx"
        nginx -t
        systemctl reload nginx
        echo "--> Host Nginx successfully reloaded to serve portfolio! <--"
    else
        echo "--> Host Nginx is already proxying to port 8080 or custom port."
    fi
else
    echo "⚠️ Warning: Nginx config file \$NGINX_CONF not found. Skipping proxy update."
fi

echo "--> Container status:"
docker-compose ps
"@

ssh root@72.62.156.234 $remoteCommands

Write-Host "`n=== Portfolio Deployment Pipeline Complete! ===" -ForegroundColor Green
