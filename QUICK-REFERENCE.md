# FPIIC BEML - Developer Quick Reference

## 🎯 What's Been Done

Your complete full-stack authentication system is ready to use!

```
✅ Backend API (FastAPI + MySQL)
✅ Frontend UI (Responsive + Modals)
✅ Database (Auto-created tables)
✅ Documentation (3 guides + AI instructions)
✅ Error Handling (User-friendly messages)
✅ Security (JWT + bcrypt)
```

---

## ⚡ 5-Minute Quick Start

### Terminal 1: Start MySQL
```
Open XAMPP → Click Start next to MySQL
```

### Terminal 2: Create Database
```
Open http://localhost/phpmyadmin
Create database: fpiic_beml
(That's it!)
```

### Terminal 3: Start Backend
```powershell
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Browser: Test Frontend
```
Open: frontend/src/pages/register.html
Test: Create account → Login → View Dashboard
```

---

## 📊 System Architecture

```
┌─────────────────────────────────────────────┐
│         Browser (Frontend)                   │
│  ┌──────────────────────────────────────┐  │
│  │ register.html                        │  │
│  │ - Form validation                    │  │
│  │ - Error/Success modals               │  │
│  │ - Loading spinner                    │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │ login.html                           │  │
│  │ - Form-data submission               │  │
│  │ - Token storage in localStorage      │  │
│  │ - Auto-redirect                      │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │ dashboard.html                       │  │
│  │ - Protected route (requires token)   │  │
│  │ - User profile display               │  │
│  │ - Session tracking                   │  │
│  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
              ↓ HTTP Requests ↓
┌─────────────────────────────────────────────┐
│       FastAPI Backend (localhost:8000)       │
│  ┌──────────────────────────────────────┐  │
│  │ POST /auth/signup                    │  │
│  │ - Validates email uniqueness         │  │
│  │ - Hashes password (bcrypt)           │  │
│  │ - Creates user record                │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │ POST /auth/login                     │  │
│  │ - Verifies credentials               │  │
│  │ - Creates JWT token (60 min expiry)  │  │
│  │ - Returns access_token               │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │ GET /auth/me (Protected)             │  │
│  │ - Verifies Bearer token              │  │
│  │ - Returns user object                │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │ POST /auth/logout (Protected)        │  │
│  │ - Verifies token is valid            │  │
│  │ - Returns success message            │  │
│  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
              ↓ SQL Queries ↓
┌─────────────────────────────────────────────┐
│    MySQL Database (fpiic_beml)              │
│  ┌──────────────────────────────────────┐  │
│  │ users table                          │  │
│  │ - id (PRIMARY KEY)                   │  │
│  │ - email (UNIQUE)                     │  │
│  │ - hashed_password                    │  │
│  │ - is_active                          │  │
│  │ - created_at                         │  │
│  │ - updated_at                         │  │
│  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## 📁 Key Files & Their Purpose

### Backend (Core Logic)
```
main.py
├─ Initializes FastAPI app
├─ Adds CORS middleware (enables frontend)
├─ Auto-creates database tables
└─ Runs on http://localhost:8000

backend/core/config.py
├─ MySQL connection string
├─ JWT settings (HS256, 60 min expiry)
└─ Loads from .env or uses defaults

backend/core/database.py
├─ SQLAlchemy engine setup
├─ Session management
└─ get_db() dependency for routes

backend/routers/auth.py ⭐ MAIN ENDPOINTS
├─ POST /auth/signup (registration)
├─ POST /auth/login (authentication)
├─ GET /auth/me (protected, requires token)
└─ POST /auth/logout (logout)

backend/utils/security.py
├─ Password hashing (bcrypt)
├─ JWT creation & verification
└─ get_current_user() (protected route helper)
```

### Frontend (User Interface)
```
frontend/src/pages/register.html
├─ Signup form
├─ Password confirmation
└─ Redirect to login

frontend/src/pages/login.html
├─ Email & password form
├─ Token storage in localStorage
└─ Redirect to dashboard

frontend/src/pages/dashboard.html ⭐ MAIN PAGE
├─ Protected route (checks token)
├─ User profile display
├─ Session statistics
└─ Logout button

frontend/src/js/auth.js ⭐ CORE FUNCTIONS
├─ login() - Form-data submission
├─ signup() - JSON submission
├─ getCurrentUser() - Fetch /auth/me
├─ logout() - Clear token
├─ getAuthHeader() - Add Bearer token to requests
└─ Modal handlers & form validation

frontend/src/js/dashboard.js
├─ Load user profile on page load
├─ Display user information
├─ Session timer
└─ Button event handlers

frontend/src/css/main.css
├─ Complete responsive styling
├─ Purple gradient theme
├─ Mobile-friendly design
└─ Modals & animations
```

---

## 🔐 Security Implementation

### Password Security
```javascript
// Backend (bcrypt hashing)
const hashed = get_password_hash("password123")
// Result: $2b$12$...encrypted...

// Never store plaintext!
```

### Authentication Flow
```
User Password → bcrypt.verify() → JWT Token
    ↓
Stored in localStorage (client-side)
    ↓
Sent in Authorization header (every protected request)
    ↓
Backend verifies JWT signature
    ↓
Extract email from token payload
    ↓
Fetch user from database
```

### Token Structure
```
Header: {
  "alg": "HS256",
  "typ": "JWT"
}

Payload: {
  "sub": "user@example.com",
  "exp": 1704067200,
  "iat": 1704063600
}

Signature: HMACSHA256(header.payload, SECRET_KEY)
```

---

## 🧪 Testing Scenarios

### Scenario 1: New User Registration
```
1. Open register.html
2. Enter: test@example.com / password123
3. Confirm password matches
4. Click "Create Account"
5. Backend: Email validation → Password hash → Save to DB
6. Frontend: Redirect to login.html
7. Database: Check users table in phpMyAdmin
```

### Scenario 2: User Login
```
1. Open login.html
2. Enter credentials
3. Click "Login"
4. Backend: Verify password → Create JWT → Return token
5. Frontend: Store token in localStorage
6. Frontend: Redirect to dashboard.html
7. Check localStorage: access_token should contain JWT
```

### Scenario 3: Dashboard Access
```
1. Dashboard.html loads
2. Check localStorage for token
3. If token exists: GET /auth/me with Bearer token
4. Backend: Verify JWT signature → Extract email → Query user
5. Frontend: Display user info, ID, creation date
6. Session timer tracks login duration
```

### Scenario 4: Token Expiration
```
1. After 60 minutes, token expires
2. Next API call: 401 Unauthorized
3. Frontend: Auto-redirect to login.html
4. User must login again to get new token
```

---

## 📝 API Endpoint Reference

### PUBLIC ENDPOINTS

#### POST /auth/signup
```
Request:
  Content-Type: application/json
  {
    "email": "user@example.com",
    "password": "password123"
  }

Response (201):
  {
    "id": 1,
    "email": "user@example.com",
    "is_active": true
  }

Errors:
  400 - Email already registered
  422 - Invalid email format
```

#### POST /auth/login
```
Request:
  Content-Type: application/x-www-form-urlencoded
  email=user@example.com&password=password123

Response (200):
  {
    "access_token": "eyJhbGc...",
    "token_type": "bearer"
  }

Errors:
  401 - Invalid email or password
  403 - User account is inactive
```

### PROTECTED ENDPOINTS (Require Authorization header)

#### GET /auth/me
```
Request:
  Authorization: Bearer <access_token>

Response (200):
  {
    "id": 1,
    "email": "user@example.com",
    "is_active": true,
    "created_at": "2024-01-01T12:00:00",
    "updated_at": "2024-01-01T12:00:00"
  }

Errors:
  401 - Invalid or missing token
```

#### POST /auth/logout
```
Request:
  Authorization: Bearer <access_token>

Response (200):
  {
    "message": "User user@example.com logged out successfully"
  }

Errors:
  401 - Invalid or missing token
```

---

## 🛠️ Common Development Tasks

### Adding a New Protected Endpoint
```python
# In backend/routers/auth.py

@router.get("/protected")
def protected_endpoint(
    current_user_email: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    user = db.query(DBUser).filter(
        DBUser.email == current_user_email
    ).first()
    return {"user": user}
```

### Calling Protected API from Frontend
```javascript
// In frontend/src/js/auth.js or dashboard.js

import { getAuthHeader } from './auth.js';

const response = await fetch(
    'http://localhost:8000/protected',
    {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader()  // Adds Bearer token
        }
    }
);

const data = await response.json();
```

### Adding a User Field
```python
# Step 1: Update model (backend/models/user.py)
class User(Base):
    __tablename__ = "users"
    # ... existing fields ...
    phone = Column(String(20))  # ADD THIS

# Step 2: Update schema (backend/schemas/user.py)
class User(UserBase):
    id: int
    is_active: bool
    phone: str  # ADD THIS

# Step 3: Update frontend form
// In register.html
<input type="tel" id="phone" name="phone" />

// In auth.js
const phone = document.getElementById('phone').value;
await signup(email, password, phone);
```

---

## 🐛 Debugging Tips

### Check API Calls
1. Open browser DevTools (F12)
2. Click "Network" tab
3. Perform action (login/signup)
4. Check:
   - Request URL ✓
   - Request headers (Authorization: Bearer ...) ✓
   - Response status (200/201 for success) ✓
   - Response body (token, user object, etc.) ✓

### Check localStorage
```javascript
// In browser console (F12):
localStorage
localStorage.getItem('access_token')
localStorage.getItem('token_type')
```

### Check Database
1. Open http://localhost/phpmyadmin
2. Select database: `fpiic_beml`
3. Click table: `users`
4. Check records, verify:
   - Email is stored ✓
   - Password is hashed (starts with $2b$) ✓
   - created_at has timestamp ✓

### View Backend Logs
```
Watch terminal where uvicorn is running for:
- SQL queries executed
- Request/response logs
- Error messages
```

---

## 📊 Database Schema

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

## ⚙️ Configuration Files

### .env (Optional - Create in backend/ directory)
```env
SQLALCHEMY_DATABASE_URL=mysql+pymysql://root:@localhost:3306/fpiic_beml
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

If not created, defaults are used from `core/config.py`

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| SETUP.md | Detailed setup & API docs |
| README-QUICK.md | 5-minute quick start |
| CHECKLIST.md | Implementation verification |
| IMPLEMENTATION-SUMMARY.md | Complete feature list |
| copilot-instructions.md | AI agent knowledge base |
| This file | Developer quick reference |

---

## ✅ Pre-Flight Checklist

Before running in production:
- [ ] Change SECRET_KEY to strong random value
- [ ] Create .env file with secrets
- [ ] Add HTTPS/SSL certificate
- [ ] Restrict CORS to specific domain
- [ ] Add rate limiting on /auth/login
- [ ] Enable database backups
- [ ] Add email verification for signup
- [ ] Implement JWT refresh tokens
- [ ] Add audit logging
- [ ] Security test all endpoints

---

## 🎯 Quick Commands

```powershell
# Start MySQL
# (Open XAMPP, click Start)

# Install dependencies
pip install -r backend/requirements.txt

# Run backend
uvicorn main:app --reload

# Check Python version
python --version

# List installed packages
pip list

# Check database in phpMyAdmin
# Open: http://localhost/phpmyadmin
# Select: fpiic_beml database
# Select: users table
```

---

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| "Module not found" | Run `pip install -r requirements.txt` |
| "MySQL connection error" | Start MySQL in XAMPP Control Panel |
| "Table doesn't exist" | Run backend once (auto-creates tables) |
| "401 Unauthorized" | Login again (token expired after 60 min) |
| "CORS error" | CORS already enabled in main.py |
| "Password hashing fails" | Ensure bcrypt package is installed |
| "Token invalid" | Check localStorage has correct token |

---

## 🚀 You're All Set!

The complete authentication system is ready. Just:
1. Start MySQL ✅
2. Install backend packages ✅
3. Run FastAPI server ✅
4. Open frontend HTML files ✅
5. Test the flow ✅

**Happy coding!** 🎉

