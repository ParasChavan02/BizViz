@echo off
REM BizViz Development Startup Script for Windows
REM This script starts both the Flask backend and React frontend

echo 🚀 Starting BizViz Development Environment
echo ==========================================

REM Check if we're in the right directory
if not exist "flask_api.py" (
    echo ❌ Error: flask_api.py not found. Please run this script from the main BizViz directory.
    pause
    exit /b 1
)

if not exist "bizviz-frontend" (
    echo ❌ Error: bizviz-frontend directory not found.
    pause
    exit /b 1
)

REM Check if Flask backend is already running
echo 🐍 Starting Flask backend on port 5000...
start "BizViz Backend" cmd /k "python flask_api.py"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Check if React frontend dependencies are installed
cd bizviz-frontend
if not exist "node_modules" (
    echo 📦 Installing npm dependencies...
    npm install
    if errorlevel 1 (
        echo ❌ Error: npm install failed
        pause
        exit /b 1
    )
)

REM Start React frontend
echo ⚛️ Starting React frontend on port 3000...
start "BizViz Frontend" cmd /k "npm start"

cd ..

echo.
echo ✅ BizViz Development Environment Ready!
echo ==========================================
echo 🌐 Frontend: http://localhost:3000
echo 🔌 Backend:  http://localhost:5000
echo.
echo Both servers are starting in separate windows.
echo Close the terminal windows to stop the servers.
echo.
pause