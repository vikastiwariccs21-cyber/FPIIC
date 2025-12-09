# Step-by-Step Execution Guide: FPIIC BEML Authentication System

## 🎯 Quick Start (TL;DR)

```powershell
# Terminal 1: Start MySQL in XAMPP
# Terminal 2: Start Backend
cd C:\Users\FPIIC\Desktop\FPIIC_dev
python -m uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000

# Terminal 3: Start Frontend
cd C:\Users\FPIIC\Desktop\FPIIC_dev\frontend
python -m http.server 8001

# Browser: Open http://localhost:8001/src/pages/index.html
```

---

## 📋 Pre-requisites

Before starting, ensure:
- **XAMPP** is installed with MySQL
- **Python 3.13+** is installed
- **Virtual environment** exists at `backend/.venv` (with all dependencies installed)
- **Network:** Ensure you use proxy `10.230.100.151:8088` if pip fails

---

## 🚀 Complete Step-by-Step Execution

### **STEP 1: Start MySQL Server (XAMPP)**

**Windows:**
1. Open **XAMPP Control Panel** (`C:\xampp\xampp-control.exe`)
2. Click the **"Start"** button next to **"MySQL"**
3. Wait for it to show "Running" (green indicator)
4. Keep this window open in the background

**Verification:**
```powershell
# Test MySQL connection
mysql -u root -p  # Press Enter (no password by default)
# Type: exit
```

Expected output: MySQL prompt appears briefly, then exits cleanly.

---

### **STEP 2: Start FastAPI Backend Server**

**Open a NEW PowerShell/Terminal window:**

```powershell
# Navigate to project root
cd C:\Users\FPIIC\Desktop\FPIIC_dev

# Activate virtual environment
cd backend
.\.venv\Scripts\Activate.ps1

# Start uvicorn server
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Expected Output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [XXXX] using StatReload
INFO:     Started server process [YYYY]
INFO:     Waiting for application startup...
INFO:     Application startup complete
```

**Verify Backend is Running:**
- Open browser: `http://127.0.0.1:8000/` 
- You should see JSON response:
```json
{
  "message": "FPIIC BEML Authentication API",
  "status": "running"
}
```

- Or visit Swagger docs: `http://127.0.0.1:8000/docs`

---

### **STEP 3: Start Frontend HTTP Server**

**Open a NEW PowerShell/Terminal window:**

```powershell
# Navigate to frontend folder
cd C:\Users\FPIIC\Desktop\FPIIC_dev\frontend

# Start a simple HTTP server on port 8001
python -m http.server 8001
```

**Expected Output:**
```
Serving HTTP on 0.0.0.0 port 8001 (http://0.0.0.0:8001/) ...
```

---

### **STEP 4: Test the Application in Browser**

**Open a NEW Browser window** and navigate to:

#### **4.1 Home / Index Page**
```
http://localhost:8001/src/pages/index.html
```

**Expected:**
- Hero section with typewriter animation
- Navigation bar with "Login / Sign Up" and "Dashboard" links
- About, Products, Contact sections visible
- All content properly aligned and styled

**Interaction:**
- Click **"Login / Sign Up"** button
- Modal appears or redirects to login page

---

#### **4.2 Registration (Sign Up)**
```
http://localhost:8001/src/pages/register.html
```

**Expected:**
- Title: "Create Your Account"
- Form fields: Email, Password, Confirm Password
- Submit button: "Sign Up"
- "Already have an account? Login here" link

**Test Registration:**
1. Enter test email: `test@example.com`
2. Enter password: `TestPassword123!`
3. Confirm password: `TestPassword123!`
4. Click **"Sign Up"**

**Expected Flow:**
- ✅ "Loading..." spinner appears (2-3 seconds)
- ✅ Success modal: "Account created successfully! Redirecting to login..."
- ✅ Auto-redirects to `login.html` after 2 seconds

**Network Request** (visible in browser DevTools > Network tab):
```
POST http://localhost:8000/auth/signup
Headers: Content-Type: application/json
Body:
{
  "email": "test@example.com",
  "password": "TestPassword123!"
}

Response (201 Created):
{
  "id": 1,
  "email": "test@example.com",
  "is_active": true
}
```

---

#### **4.3 Login**
```
http://localhost:8001/src/pages/login.html
```

**Expected:**
- Title: "Welcome Back"
- Form fields: Email, Password
- Submit button: "Login"
- "Don't have an account? Sign up here" link

**Test Login with registered account:**
1. Enter email: `test@example.com`
2. Enter password: `TestPassword123!`
3. Click **"Login"**

**Expected Flow:**
- ✅ "Loading..." spinner appears (1-2 seconds)
- ✅ Success modal: "Login successful! Redirecting to dashboard..."
- ✅ Token stored in localStorage (verify in browser DevTools > Application > Local Storage > `access_token`)
- ✅ Auto-redirects to `dashboard.html` after 2 seconds

**Network Request** (visible in browser DevTools > Network tab):
```
POST http://localhost:8000/auth/login
Headers: Content-Type: application/x-www-form-urlencoded
Body: email=test@example.com&password=TestPassword123!

Response (200 OK):
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

**LocalStorage Check:**
- Open DevTools (F12) → Application tab
- Navigate to "Local Storage" → `http://localhost:8001`
- You should see: `access_token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

---

#### **4.4 Dashboard (Protected Page)**
```
http://localhost:8001/src/pages/dashboard.html
```

**Expected:**
- ✅ Page loads without redirect (token is valid)
- Title: "User Dashboard"
- Displays user profile:
  - **Email:** test@example.com
  - **Account Status:** Active
  - **Member Since:** [creation date]
  - **Last Login:** [timestamp]
- Sections:
  - Quick Actions (Refresh, Change Password, Logout)
  - Activity Stats (Login Count, Last IP, etc.)
  - Session Timer (shows time remaining until logout)

**Network Request** (sent automatically on page load):
```
GET http://localhost:8000/auth/me
Headers: Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

Response (200 OK):
{
  "id": 1,
  "email": "test@example.com",
  "is_active": true
}
```

**Test Logout:**
1. Click **"Logout"** button on dashboard
2. Expected flow:
   - ✅ Token removed from localStorage
   - ✅ Redirect to login page
   - ✅ Try to access dashboard again → auto-redirect to login (401 protection works)

---

## 🔄 Complete End-to-End Flow Diagram

```
User Opens Browser
        ↓
   index.html (Home Page)
        ↓
  Click "Login / Sign Up"
        ↓
   register.html (Sign Up Form)
        ↓
  Enter email & password
        ↓
  POST /auth/signup
        ↓
  MySQL: INSERT INTO users (email, hashed_password, is_active)
        ↓
  Response: {id, email, is_active}
        ↓
  Success modal → Redirect to login.html
        ↓
   login.html (Login Form)
        ↓
  Enter email & password
        ↓
  POST /auth/login (form-data)
        ↓
  Backend: Verify password (bcrypt.verify)
        ↓
  JWT Token Created: sign({"sub": email, "exp": timestamp})
        ↓
  Response: {access_token, token_type}
        ↓
  Frontend: Store in localStorage
        ↓
  Success modal → Redirect to dashboard.html
        ↓
  GET /auth/me (with Bearer token)
        ↓
  Backend: Verify JWT → Extract email
        ↓
  MySQL: SELECT * FROM users WHERE email = ?
        ↓
  Response: {id, email, is_active, created_at, updated_at}
        ↓
  Dashboard: Render user profile & stats
```

---

## 🐛 Troubleshooting

### **Issue: "Can't connect to MySQL server"**
- **Cause:** MySQL (XAMPP) is not running
- **Solution:** Start MySQL in XAMPP Control Panel

### **Issue: "ModuleNotFoundError: No module named 'backend'"**
- **Cause:** Running uvicorn from wrong directory
- **Solution:** Always run from project root:
  ```powershell
  cd C:\Users\FPIIC\Desktop\FPIIC_dev
  python -m uvicorn backend.main:app --reload
  ```

### **Issue: "CORS error" or "localhost:8001 cannot reach localhost:8000"**
- **Cause:** Backend CORS not configured
- **Solution:** Backend has CORS enabled (check `main.py`). Ensure both are running.

### **Issue: Token not sent to backend**
- **Cause:** Authorization header missing
- **Solution:** Check `frontend/src/utils/api.js` → `getAuthHeader()` function

### **Issue: 401 Unauthorized on /auth/me**
- **Cause:** Token expired or invalid
- **Solution:** Login again (token expires in 60 minutes by default)

---

## 📊 API Endpoints Reference

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| `GET` | `/` | Health check | ❌ No |
| `POST` | `/auth/signup` | Register new user | ❌ No |
| `POST` | `/auth/login` | Login & get token | ❌ No |
| `GET` | `/auth/me` | Get current user | ✅ Yes (Bearer) |
| `POST` | `/auth/logout` | Logout & verify token | ✅ Yes (Bearer) |

---

## 🗄️ Database Schema

```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  hashed_password VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX(email)
);
```

---

## 🔒 Authentication Flow

### **Password Security:**
- Passwords are hashed using **bcrypt** before storing
- Plain passwords are NEVER stored in database
- Hash verification uses `passlib.context.CryptContext`

### **JWT Token:**
- **Header:** `{alg: "HS256", typ: "JWT"}`
- **Payload:** `{sub: "email", exp: timestamp}`
- **Secret:** Stored in `backend/core/config.py` (change in production!)
- **Expiry:** 60 minutes (configurable in `.env`)

### **Protected Routes:**
- All protected routes require: `Authorization: Bearer <token>` header
- Token verified using `backend/utils/security.py` → `get_current_user()`
- Invalid/expired tokens return `401 Unauthorized`

---

## 📁 File Structure

```
FPIIC_dev/
├── backend/
│   ├── main.py                    # FastAPI entry point
│   ├── core/
│   │   ├── config.py              # Settings (database URL, JWT secret)
│   │   ├── database.py            # SQLAlchemy setup
│   │   └── __init__.py
│   ├── models/
│   │   └── user.py                # User ORM model
│   ├── routers/
│   │   └── auth.py                # Authentication endpoints
│   ├── schemas/
│   │   └── user.py                # Pydantic validation models
│   ├── utils/
│   │   └── security.py            # Password hashing & JWT
│   ├── requirements.txt           # Python dependencies
│   └── .venv/                     # Virtual environment
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── index.html         # Home page
│   │   │   ├── login.html         # Login form
│   │   │   ├── register.html      # Sign up form
│   │   │   └── dashboard.html     # User dashboard (protected)
│   │   ├── js/
│   │   │   ├── auth.js            # Auth functions & form handlers
│   │   │   ├── dashboard.js       # Dashboard logic
│   │   │   └── script.js          # Navigation & animations
│   │   ├── css/
│   │   │   └── main.css           # Unified styles
│   │   └── utils/
│   │       └── api.js             # Centralized API config
│   └── public/
│
└── STEP_BY_STEP_EXECUTION_GUIDE.md  # This file!
```

---

## ✅ Verification Checklist

- [ ] XAMPP MySQL is running
- [ ] Backend uvicorn server is running on `http://0.0.0.0:8000`
- [ ] Frontend HTTP server is running on `http://0.0.0.0:8001`
- [ ] Index page loads: `http://localhost:8001/src/pages/index.html`
- [ ] Can register new account via signup form
- [ ] Account is created in MySQL `users` table
- [ ] Can login with registered email & password
- [ ] JWT token is stored in localStorage
- [ ] Dashboard loads and shows user email
- [ ] Logout removes token and redirects to login
- [ ] Accessing dashboard without token redirects to login (401 protection)

---

## 📞 Quick Commands

```powershell
# Check if MySQL is running
mysql -u root

# View database tables
mysql -u root
> USE fpiic_beml;
> SHOW TABLES;
> SELECT * FROM users;

# Backend logs (should be visible in terminal where uvicorn runs)
# Frontend logs (visible in browser Console: F12 → Console tab)

# Clear browser localStorage (if needed)
# DevTools → Application → Local Storage → Right-click → Delete All
```

---

**Now you're ready to test the complete FPIIC BEML authentication system!** 🚀
