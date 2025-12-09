@echo off
REM Start FPIIC BEML Development Environment
REM This script starts both backend and frontend servers

cls
echo.
echo ===============================================
echo   FPIIC BEML - Development Server Launcher
echo ===============================================
echo.

REM Check if running from correct directory
if not exist "backend\main.py" (
    echo ERROR: main.py not found in backend folder!
    echo Make sure you run this from: C:\Users\FPIIC\Desktop\FPIIC_dev
    pause
    exit /b 1
)

REM Check MySQL
echo Checking MySQL...
echo (Make sure XAMPP MySQL is running!)
echo.

REM Start Backend
echo Starting FastAPI Backend on http://127.0.0.1:8000...
start "FPIIC Backend" cmd /k "cd backend && .\.venv\Scripts\activate.bat && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000"

timeout /t 3 /nobreak

REM Start Frontend
echo Starting Frontend Server on http://localhost:8001...
start "FPIIC Frontend" cmd /k "cd frontend && python -m http.server 8001"

echo.
echo ===============================================
echo   Servers Started!
echo ===============================================
echo.
echo Backend (API):     http://127.0.0.1:8000
echo Swagger Docs:      http://127.0.0.1:8000/docs
echo.
echo Frontend (Web):    http://localhost:8001/src/pages/
echo Index:            http://localhost:8001/src/pages/index.html
echo Register:         http://localhost:8001/src/pages/register.html
echo Login:            http://localhost:8001/src/pages/login.html
echo Dashboard:        http://localhost:8001/src/pages/dashboard.html
echo.
echo ===============================================
echo   IMPORTANT: Start MySQL in XAMPP first!
echo ===============================================
echo.
pause
