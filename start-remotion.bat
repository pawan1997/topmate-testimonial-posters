@echo off
echo 🚀 Starting Remotion Studio (Windows Stable Mode)
echo.
echo This will start Remotion with better Windows compatibility
echo Press Ctrl+C to stop the server
echo.

:: Set Node.js memory limit
set NODE_OPTIONS=--max-old-space-size=4096

:: Start Remotion studio
npx remotion studio src/index.ts

:: If we get here, the process exited
echo.
echo ⚠️  Remotion studio stopped
echo 🔄 Restarting in 5 seconds...
echo Press Ctrl+C to cancel restart
timeout /t 5 /nobreak >nul

:: Restart automatically
goto :eof
