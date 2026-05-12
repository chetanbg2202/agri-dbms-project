@echo off
echo =======================================================
echo Smart Crop Advisor ^& Disease Detector - Deployment Script
echo =======================================================
echo.

echo [1/3] Building the React Frontend...
cd frontend
call npm install
call npm run build
cd ..

echo [2/3] Installing Backend Dependencies...
cd backend
call npm install
call npm install -g localtunnel

echo [3/3] Starting the Server and LocalTunnel...
echo WARNING: Make sure your MySQL server (via XAMPP or separate service) is running!
echo The website will be available at the public URL below:
echo.

start /B node server.js
timeout /t 3 /nobreak >nul
call npx localtunnel --port 5000
