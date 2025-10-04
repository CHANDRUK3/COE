@echo off
echo Starting Rural Health Guardian - Disease Outbreak Early Warning System
echo.

echo Starting MongoDB (if not already running)...
start "MongoDB" mongod

echo Waiting for MongoDB to start...
timeout /t 3 /nobreak > nul

echo Starting Backend API...
start "Backend API" cmd /k "cd backend && npm start"

echo Waiting for Backend to start...
timeout /t 5 /nobreak > nul

echo Starting ML Model...
start "ML Model" cmd /k "cd ml && python predictor.py"

echo Waiting for ML Model to start...
timeout /t 5 /nobreak > nul

echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo All services are starting up!
echo.
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:5000/api
echo ML Model: http://localhost:5001
echo.
echo Press any key to exit...
pause > nul
