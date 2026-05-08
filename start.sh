#!/bin/bash

echo "🚀 Starting Nexcart..."
echo ""

# Kill any existing node processes
echo "🔄 Cleaning up old processes..."
pkill -f "node.*server.js" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true
sleep 2

# Check if MongoDB is running (optional)
echo "🔍 Checking MongoDB..."
if command -v mongod &> /dev/null; then
    if pgrep -x "mongod" > /dev/null; then
        echo "✅ MongoDB is running"
    else
        echo "⚠️  MongoDB is not running. Starting it..."
        brew services start mongodb-community 2>/dev/null || echo "Please start MongoDB manually"
    fi
else
    echo "⚠️  MongoDB not found. Using MongoDB Atlas or start MongoDB manually."
fi

echo ""
echo "🎯 Starting servers..."
echo "   Backend: http://localhost:5001"
echo "   Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop"
echo ""

# Start both servers
npm run dev
