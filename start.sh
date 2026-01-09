#!/bin/bash

echo "🚀 Starting Speech Pronunciation Scoring Application"
echo ""

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first:"
    echo "   brew services start mongodb-community"
    echo "   OR"
    echo "   mongod --config /usr/local/etc/mongod.conf"
    echo ""
fi

# Start backend
echo "📦 Starting Backend (FastAPI)..."
cd backend

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment and start server
source venv/bin/activate

# Check if dependencies are installed
if ! pip show fastapi > /dev/null 2>&1; then
    echo "Installing dependencies..."
    pip install -r requirements.txt
fi

# Check if database is seeded
echo "Seeding database..."
python seed_data.py

# Start backend server in background
echo "Starting FastAPI server on http://localhost:8000"
uvicorn main:app --reload &
BACKEND_PID=$!

cd ..

# Wait for backend to start
sleep 3

# Start frontend
echo ""
echo "🎨 Starting Frontend (React + Vite)..."
cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    yarn install
fi

# Start frontend
echo "Starting Vite dev server on http://localhost:5173"
yarn dev &
FRONTEND_PID=$!

cd ..

echo ""
echo "✅ Application is running!"
echo ""
echo "📍 Frontend: http://localhost:5173"
echo "📍 Backend:  http://localhost:8000"
echo "📍 API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Wait for Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
