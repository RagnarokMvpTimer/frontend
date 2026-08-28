@echo off
:: Next.js Dev Server Clean Restart Utility for Windows
title Next.js Clean Restart

echo ==================================================
echo       NEXT.JS DEV SERVER CLEAN RESTART
echo ==================================================
echo.

echo 1. Stopping any processes on ports 3000, 3001, and 3002...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
    taskkill /F /PID %%a 2>nul && echo   [Port 3000] Process %%a terminated.
)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3001') do (
    taskkill /F /PID %%a 2>nul && echo   [Port 3001] Process %%a terminated.
)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3002') do (
    taskkill /F /PID %%a 2>nul && echo   [Port 3002] Process %%a terminated.
)
echo.

echo 2. Purging Next.js dev cache (.next directory)...
if exist .next (
    rmdir /s /q .next
    echo   Cache deleted successfully!
) else (
    echo   No cache directory found. Skipping...
)
echo.

echo 3. Launching Next.js Dev Server...
echo    Open http://localhost:3000 in your browser.
echo.
npm run dev
