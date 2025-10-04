#!/bin/bash

echo "Starting Rural Health Guardian - Disease Outbreak Early Warning System"
echo

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        echo "Port $1 is already in use"
        return 1
    else
        return 0
    fi
}

# Start MongoDB if not running
if ! pgrep -x "mongod" > /dev/null; then
    echo "Starting MongoDB..."
    mongod --fork --logpath /var/log/mongodb/mongod.log
    sleep 3
else
    echo "MongoDB is already running"
fi

# Start Backend API
echo "Starting Backend API..."
cd backend
npm start &
BACKEND_PID=$!
cd ..
sleep 5

# Start ML Model
echo "Starting ML Model..."
cd ml
python predictor.py &
ML_PID=$!
cd ..
sleep 5

# Start Frontend
echo "Starting Frontend..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

echo
echo "All services are starting up!"
echo
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:5000/api"
echo "ML Model: http://localhost:5001"
echo
echo "Press Ctrl+C to stop all services"

# Function to cleanup on exit
cleanup() {
    echo
    echo "Stopping all services..."
    kill $BACKEND_PID $ML_PID $FRONTEND_PID 2>/dev/null
    exit
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for user to stop
wait
