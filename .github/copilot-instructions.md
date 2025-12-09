# FPIIC BEML - AI Coding Agent Instructions

## Project Overview
FPIIC BEML is a complete full-stack authentication system with a FastAPI backend and vanilla JavaScript frontend. The project implements user signup/login with JWT token-based authentication and MySQL (via XAMPP) database persistence. Fully working end-to-end with a professional dashboard.

**Key Tech Stack:**
- **Backend:** FastAPI, SQLAlchemy, MySQL (XAMPP), JWT (PyJWT), Bcrypt
- **Frontend:** Vanilla JavaScript (ES6 modules), HTML5, CSS3
- **Database:** MySQL via XAMPP (default: root user, no password)
- **Project Name:** FPIIC BEML (FPIIC Engineers – BEML Limited)

## Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload  # http://localhost:8000
```

### Frontend
Open directly in browser:
- Login: `frontend/src/pages/login.html`
- Register: `frontend/src/pages/register.html`
- Dashboard: `frontend/src/pages/dashboard.html` (after login)

**Ensure XAMPP MySQL is running before starting backend.**

## Architecture & Data Flow

### Backend Structure (`backend/`)
- **`core/`** - Configuration and database setup
  - `config.py`: Settings (MySQL URL, JWT secret, token expiry using Pydantic BaseSettings)
  - `database.py`: SQLAlchemy engine, SessionLocal factory, `get_db()` dependency injection
- **`models/`** - SQLAlchemy ORM models
  - `user.py`: User table with email (unique), hashed_password, is_active, created_at, updated_at
- **`routers/`** - FastAPI route handlers
  - `auth.py`: POST `/auth/signup`, POST `/auth/login`, GET `/auth/me`, POST `/auth/logout`
- **`schemas/`** - Pydantic request/response validation
  - `user.py`: UserBase, UserCreate, User, Token, TokenData models with orm_mode=True
- **`utils/`** - Helper functions
  - `security.py`: Password hashing (bcrypt), JWT token creation/verification, `get_current_user()` dependency

### Critical Patterns
1. **Database Access:** All routes use `Depends(get_db)` to inject SQLAlchemy sessions
2. **Auth Flow:** Email + password (form-data) → bcrypt verification → JWT token creation (sub="email")
3. **Protected Routes:** Use `Depends(get_current_user)` to verify Bearer token and extract email
4. **Form Data:** Login endpoint expects form-data with `email` and `password` fields (not JSON)
5. **Schema Naming:** Import DB models as `User as DBUser` to avoid collision with Pydantic `User` schema
6. **Token Structure:** JWT payload: `{"sub": email, "exp": timestamp}`, signed with HS256

### Frontend Structure (`frontend/`)
- **`src/pages/`** - HTML pages (responsive with modals for errors/success)
  - `index.html`: Home page
  - `login.html`: Login form with error handling
  - `register.html`: Signup form with password confirmation
  - `dashboard.html`: User dashboard with profile info, stats, actions
- **`src/js/`** - ES6 modules
  - `auth.js`: Export functions: `login()`, `signup()`, `getCurrentUser()`, `logout()`, `getAuthHeader()`, `isAuthenticated()`. Form handlers & modal logic.
  - `dashboard.js`: Load user profile via `/auth/me`, display info, session timer, refresh & logout handlers
  - `script.js`: Navigation toggle, typewriter animation
- **`src/css/main.css`** - Complete styling (gradient backgrounds, responsive grid, modals, spinners)
- **`src/utils/api.js`** - API base URL configuration

## Integration Points & Data Flow

### Frontend → Backend Communication
1. **Registration:** POST `/auth/signup` with JSON `{email, password}`
   - Response: User object with id, email, is_active
2. **Login:** POST `/auth/login` with form-data `email`, `password`
   - Response: `{access_token, token_type}`
   - Frontend stores token in `localStorage.access_token`
3. **Protected Calls:** GET `/auth/me` with header `Authorization: Bearer <token>`
   - Response: User object
   - Auto-redirects to login on 401
4. **Logout:** Local token removal + optional POST `/auth/logout` (verifies token)

### Auth Flow Diagram
```
Register → Signup form → POST /auth/signup → Hash password → Store user
   ↓
Login → Login form → POST /auth/login (form-data) → Verify password → JWT token → localStorage
   ↓
Dashboard → GET /auth/me (Bearer token) → Validate token → Return user info → Display profile
   ↓
Logout → Remove token from localStorage → Redirect to login
```

## Database Schema

### Users Table (auto-created by SQLAlchemy)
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

## Developer Workflows

### Running Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
- Auto-creates MySQL tables on startup via `Base.metadata.create_all(bind=engine)`
- Swagger docs: http://localhost:8000/docs

### Database Setup with XAMPP
1. Start MySQL in XAMPP Control Panel
2. Open phpMyAdmin: http://localhost/phpmyadmin
3. Create database: `fpiic_beml`
4. Tables auto-created on first backend run

### Environment Configuration
Settings in `backend/core/config.py` load from `.env` or defaults:
```
SQLALCHEMY_DATABASE_URL=mysql+pymysql://root:@localhost:3306/fpiic_beml
SECRET_KEY=your-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

## Code Conventions & Patterns

### Do's
- Use `Depends(get_db)` for all database access
- Use `Depends(get_current_user)` for protected routes (returns email string)
- Validate input via Pydantic schemas before DB operations
- Hash passwords with bcrypt before storing
- Use `orm_mode=True` in Pydantic models for SQLAlchemy integration
- Send form-data for login (Content-Type: application/x-www-form-urlencoded)
- Store JWT in localStorage, send via `Authorization: Bearer <token>` header

### Don'ts
- Don't hardcode database credentials (use `.env`)
- Don't expose raw SQL/DB errors to users (use HTTPException with generic messages)
- Don't send plaintext passwords in responses or logs
- Avoid mixing Pydantic and SQLAlchemy models without aliases
- Don't send JSON for login endpoint (use form-data)
- Don't store sensitive data in localStorage beyond access token

### Error Handling Pattern
```python
# from fastapi import HTTPException, status

raise HTTPException(
    status_code=status.HTTP_400_BAD_REQUEST,
    detail="Email already registered"
)
```

### Frontend Error/Success Handling
- Use `showError(message)` to display error modal
- Use `showSuccess(message)` to display success modal
- Use `showSpinner(true/false)` for loading state
- Modal HTML must have id="errorModal", "successModal" with close handlers

## Key Files to Understand First
1. `main.py` - Entry point, app initialization, table creation
2. `backend/routers/auth.py` - All authentication endpoints
3. `backend/core/database.py` - Session management, dependency injection
4. `backend/utils/security.py` - Password hashing & JWT handling
5. `frontend/src/js/auth.js` - Client-side auth logic & form handlers
6. `frontend/src/js/dashboard.js` - Protected endpoint access & user display
7. `frontend/src/pages/dashboard.html` - Dashboard UI structure
8. `frontend/src/css/main.css` - Complete styling with responsive design

## Common Tasks

### Adding a Protected Route
```python
# In backend/routers/auth.py or new router
@router.get("/protected-endpoint")
def protected_endpoint(current_user_email: str = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(DBUser).filter(DBUser.email == current_user_email).first()
    return {"message": f"Hello {user.email}"}
```

### Calling Protected API from Frontend
```javascript
// In frontend JS
import { getAuthHeader } from './auth.js';

const response = await fetch('http://localhost:8000/protected-endpoint', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader()
    }
});
```

### Adding User Fields
1. Update `User` SQLAlchemy model in `backend/models/user.py`
2. Update `User` Pydantic schema in `backend/schemas/user.py`
3. Database migration handled automatically by SQLAlchemy

## Security Notes (Production)
- Change `SECRET_KEY` to strong random value
- Use `.env` for all secrets, add to `.gitignore`
- Enable HTTPS/SSL
- Implement rate limiting on login
- Add CORS middleware if frontend on different origin
- Consider JWT token refresh mechanism
- Add email verification for signup
- Implement password strength requirements

## Troubleshooting

| Issue | Cause | Solution |
|-------|-------|----------|
| MySQL connection error | XAMPP not running | Start MySQL in XAMPP Control Panel |
| 404 on /auth/login | Backend not running | Run `uvicorn main:app --reload` |
| 401 on dashboard | Token expired/invalid | Login again, check localStorage |
| CORS errors | Frontend/backend different origins | Add CORSMiddleware to main.py |
| Token not being sent | Missing Authorization header | Verify `getAuthHeader()` usage |

## Future Expansion Points
- Email verification for signup
- Password reset with email link
- User profile editing endpoint
- Change password functionality
- Account deactivation
- JWT token refresh mechanism
- Two-factor authentication
- Social login (OAuth)
- Audit logging
- Advanced permission/role system

