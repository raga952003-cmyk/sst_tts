@echo off
echo Starting VoxaAI Backend and Frontend...
echo.

start "VoxaAI Backend" cmd /k "cd backend && uvicorn main:app --reload --port 8001"
timeout /t 3 /nobreak >nul

start "VoxaAI Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo VoxaAI is starting!
echo Backend: http://127.0.0.1:8001
echo Frontend: http://localhost:5173
echo.
pause
