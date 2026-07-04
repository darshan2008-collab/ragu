@echo off
echo Starting Smart Electric Backend Server...
cd /d "%~dp0\server"
echo Installing backend dependencies (npm install)...
call npm install
if %ERRORLEVEL% neq 0 (
    echo.
    echo Error: npm install failed. Make sure Node.js is installed.
    pause
    exit /b %ERRORLEVEL%
)
echo Starting Express API & WebSocket Gateway...
call npm start
pause
