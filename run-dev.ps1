# run-dev.ps1
# Start backend and frontend servers for FPIIC BEML

Write-Host "=== FPIIC BEML - Development Server Launcher ===" -ForegroundColor Cyan

# Start backend in a new PowerShell window
Write-Host "`nStarting FastAPI backend on http://127.0.0.1:8000..." -ForegroundColor Yellow
$backendCommand = @"
cd C:\Users\FPIIC\Desktop\FPIIC_dev\backend
.\.venv\Scripts\Activate.ps1
uvicorn main:app --reload --port 8000
"@
Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCommand

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start frontend in a new PowerShell window
Write-Host "`nStarting frontend static server on http://localhost:8000/src/pages/..." -ForegroundColor Yellow
$frontendCommand = @"
cd C:\Users\FPIIC\Desktop\FPIIC_dev\frontend
python -m http.server 8001
"@
Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCommand

Write-Host "`n=== Both servers are starting ===" -ForegroundColor Green
Write-Host "Backend (API):   http://127.0.0.1:8000" -ForegroundColor Cyan
Write-Host "Frontend (Web):  http://localhost:8001/src/pages/" -ForegroundColor Cyan
Write-Host "`nTo test end-to-end flow, visit:" -ForegroundColor Yellow
Write-Host "1. Index:     http://localhost:8001/src/pages/index.html" -ForegroundColor Gray
Write-Host "2. Register:  http://localhost:8001/src/pages/register.html" -ForegroundColor Gray
Write-Host "3. Login:     http://localhost:8001/src/pages/login.html" -ForegroundColor Gray
Write-Host "4. Dashboard: http://localhost:8001/src/pages/dashboard.html (after login)" -ForegroundColor Gray
