@echo off
echo Starting Simple Auth Database Demo...
cd /d "%~dp0"
echo Installing Express server dependencies...
call npm install
if %ERRORLEVEL% neq 0 (
    echo.
    echo Error: npm install failed. Make sure Node.js is installed.
    pause
    exit /b %ERRORLEVEL%
)
echo Starting server...
echo Point your browser to http://localhost:4000
start http://localhost:4000
call node server.js
pause
