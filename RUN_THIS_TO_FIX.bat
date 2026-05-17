@echo off
echo ================================================================================
echo                    TAILWIND CSS FIX - AUTO SCRIPT
echo ================================================================================
echo.
echo This script will:
echo 1. Clear the build cache
echo 2. Rebuild the project
echo 3. Start the development server
echo.
echo ================================================================================
echo.

echo [Step 1/3] Clearing build cache...
if exist .next (
    rmdir /s /q .next
    echo ✓ Cache cleared
) else (
    echo ✓ No cache to clear
)
echo.

echo [Step 2/3] Rebuilding project...
call npm run build
echo.

if %errorlevel% neq 0 (
    echo ✗ Build failed! Check the errors above.
    pause
    exit /b 1
)

echo ✓ Build successful!
echo.

echo [Step 3/3] Starting development server...
echo.
echo ================================================================================
echo                    DEV SERVER STARTING
echo ================================================================================
echo.
echo Your portfolio will be available at: http://localhost:3000
echo.
echo After the server starts:
echo 1. Open your browser to http://localhost:3000
echo 2. Press Ctrl+Shift+R to hard refresh
echo.
echo To stop the server, press Ctrl+C
echo.
echo ================================================================================
echo.

call npm run dev
