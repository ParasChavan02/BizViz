#!/usr/bin/env bash

# BizViz Development Startup Script
# This script starts both the Flask backend and React frontend

echo "🚀 Starting BizViz Development Environment"
echo "=========================================="

# Check if we're in the right directory
if [ ! -f "flask_api.py" ]; then
    echo "❌ Error: flask_api.py not found. Please run this script from the main BizViz directory."
    exit 1
fi

if [ ! -d "bizviz-frontend" ]; then
    echo "❌ Error: bizviz-frontend directory not found."
    exit 1
fi

# Function to check if a port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        return 0
    else
        return 1
    fi
}

# Check if Flask backend is already running
if check_port 5000; then
    echo "ℹ️  Flask backend already running on port 5000"
else
    echo "🐍 Starting Flask backend on port 5000..."
    python flask_api.py &
    FLASK_PID=$!
    echo "Flask PID: $FLASK_PID"
    sleep 3
fi

# Check if React frontend is already running
if check_port 3000; then
    echo "ℹ️  React frontend already running on port 3000"
else
    echo "⚛️  Starting React frontend on port 3000..."
    cd bizviz-frontend
    if [ ! -d "node_modules" ]; then
        echo "📦 Installing npm dependencies..."
        npm install
    fi
    npm start &
    REACT_PID=$!
    echo "React PID: $REACT_PID"
    cd ..
fi

echo ""
echo "✅ BizViz Development Environment Ready!"
echo "=========================================="
echo "🌐 Frontend: http://localhost:3000"
echo "🔌 Backend:  http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup processes on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down BizViz development environment..."
    if [ ! -z "$FLASK_PID" ]; then
        kill $FLASK_PID 2>/dev/null
        echo "Stopped Flask backend"
    fi
    if [ ! -z "$REACT_PID" ]; then
        kill $REACT_PID 2>/dev/null
        echo "Stopped React frontend"
    fi
    exit 0
}

# Set up signal handling
trap cleanup SIGINT SIGTERM

# Keep script running
wait