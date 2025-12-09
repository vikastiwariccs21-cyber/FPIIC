# FPIIC BEML - Complete Setup & Execution Guide

## Prerequisites
- Python 3.8 or higher
- XAMPP with MySQL running
- Git (optional)

## Backend Setup

### Step 1: Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Step 2: Create MySQL Database

1. Open phpMyAdmin (http://localhost/phpmyadmin)
2. Create a new database named `fpiic_beml`
3. No tables needed - they'll be auto-created by SQLAlchemy

### Step 3: Configure Environment (Optional)

Create a `.env` file in the `backend` directory:

```env
DATABASE_URL=mysql+pymysql://root:@localhost:3306/fpiic_beml
SECRET_KEY=your-secret-key-here-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

**Default Configuration (if .env not created):**
- Database: `mysql+pymysql://root:@localhost:3306/fpiic_beml`
- Secret Key: `your-secret-key-change-in-production`
- Algorithm: `HS256`
- Token Expiry: `60 minutes`

### Step 4: Run the Backend Server

From the `backend` directory:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

You should see output like:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

**The backend server is now running on http://localhost:8000**

## Frontend Setup

The frontend is vanilla JavaScript - no build process needed!

### Step 1: Open in Browser

Simply open the HTML files in a browser:
- **Register:** `frontend/src/pages/register.html`
- **Login:** `frontend/src/pages/login.html`
- **Dashboard:** `frontend/src/pages/dashboard.html` (after login)
- **Home:** `frontend/src/pages/index.html`

Or use a simple HTTP server:

```bash
# From the frontend directory
python -m http.server 3000
# Then visit http://localhost:3000/src/pages/login.html
```

## Complete Workflow

### 1. **User Registration**
- Navigate to the register page
- Enter email and password
- Confirm password matches
- Account created and stored in MySQL

### 2. **User Login**
- Navigate to login page
- Enter email and password
- JWT token received and stored in localStorage
- Redirected to dashboard

### 3. **Dashboard Access**
- Dashboard automatically loads user information via `/auth/me` endpoint
- Displays:
  - User email
  - User ID
  - Account status (Active/Inactive)
  - Member since date
  - Session statistics
- Logout button removes token and redirects to login

### 4. **Token-Protected Routes**
The backend enforces JWT authentication on:
- `GET /auth/me` - Get current user info
- `POST /auth/logout` - Logout endpoint

## API Endpoints

### Authentication Routes

#### **POST /auth/signup**
Create a new user account

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "is_active": true
}
```

#### **POST /auth/login**
Login with email and password (form-data)

**Request:**
```
Content-Type: application/x-www-form-urlencoded
email=user@example.com&password=password123
```

**Response:**
```json
{
  "access_token": "eyJhbGc...",
  "token_type": "bearer"
}
```

#### **GET /auth/me**
Get current authenticated user (requires Bearer token)

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "is_active": true,
  "created_at": "2024-01-01T12:00:00",
  "updated_at": "2024-01-01T12:00:00"
}
```

#### **POST /auth/logout**
Logout user (requires Bearer token)

**Response:**
```json
{
  "message": "User user@example.com logged out successfully"
}
```

## Database Schema

### Users Table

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

The table is auto-created by SQLAlchemy when you run the backend.

## Frontend Structure

```
frontend/
├── src/
│   ├── js/
│   │   ├── auth.js          # Authentication logic & form handlers
│   │   ├── dashboard.js     # Dashboard loading & user info display
│   │   └── script.js        # Navigation & common utilities
│   ├── pages/
│   │   ├── index.html       # Home page
│   │   ├── register.html    # Registration form
│   │   ├── login.html       # Login form
│   │   └── dashboard.html   # User dashboard
│   ├── css/
│   │   └── main.css         # Complete styling
│   ├── images/
│   └── utils/
│       └── api.js           # API base configuration
└── public/
```

## Backend Structure

```
backend/
├── main.py              # FastAPI app initialization
├── requirements.txt     # Python dependencies
├── core/
│   ├── config.py        # Settings & configuration
│   └── database.py      # SQLAlchemy setup & session management
├── models/
│   └── user.py          # User SQLAlchemy model
├── routers/
│   └── auth.py          # Authentication endpoints
├── schemas/
│   └── user.py          # Pydantic models for validation
└── utils/
    └── security.py      # Password hashing & JWT handling
```

## Troubleshooting

### **MySQL Connection Error**
- Ensure XAMPP MySQL is running
- Check database URL in config.py: `mysql+pymysql://root:@localhost:3306/fpiic_beml`
- Verify the `fpiic_beml` database exists

### **404 Not Found for /auth/login**
- Ensure backend is running on http://localhost:8000
- Check the `API_BASE` in `frontend/src/js/auth.js` points to correct URL

### **401 Unauthorized on Dashboard**
- Token might be expired - login again
- Check localStorage has `access_token` saved (use Browser DevTools)
- Verify JWT token is being sent in Authorization header

### **CORS Errors**
If frontend and backend run on different origins, add CORS middleware to `main.py`:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Security Notes

⚠️ **Important for Production:**
1. Change `SECRET_KEY` in config.py to a strong random value
2. Never commit `.env` files with secrets to version control
3. Use HTTPS in production
4. Implement rate limiting on login endpoint
5. Add CSRF protection
6. Consider adding email verification for signup
7. Add password strength requirements
8. Implement JWT token refresh mechanism

## Testing the Complete Flow

1. **Register:**
   - Open http://localhost:3000/src/pages/register.html (or register.html directly)
   - Enter: `test@example.com` / `password123`
   - Should redirect to login

2. **Login:**
   - Enter same credentials
   - Should redirect to dashboard

3. **Dashboard:**
   - Should display user email and ID
   - Logout button should redirect to login

4. **Database Verification:**
   - Check phpMyAdmin: `fpiic_beml` > `users` table
   - Verify hashed password is stored (bcrypt format)

## Additional Features to Add

- [ ] Email verification for signup
- [ ] Password reset functionality
- [ ] User profile editing
- [ ] Change password feature
- [ ] Account deactivation
- [ ] Session management
- [ ] API documentation (Swagger at /docs)
- [ ] Rate limiting
- [ ] Audit logging
- [ ] Two-factor authentication

## Support

For issues or questions, check:
- Backend logs in terminal
- Browser console for frontend errors (F12)
- Network tab to verify API calls
- phpMyAdmin for database issues
