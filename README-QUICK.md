# FPIIC BEML - Quick Start Reference

## 🚀 Get Started in 5 Minutes

### Prerequisites
✅ XAMPP installed with MySQL
✅ Python 3.8+
✅ Modern web browser

---

## Step 1: Start MySQL

1. Open XAMPP Control Panel
2. Click **Start** next to MySQL
3. Verify status shows "Running"

---

## Step 2: Install Backend Dependencies

```powershell
cd backend
pip install -r requirements.txt
```

---

## Step 3: Create Database

1. Open http://localhost/phpmyadmin in browser
2. Click **Databases** tab
3. Enter `fpiic_beml` in "Create new database" field
4. Click **Create**

---

## Step 4: Run Backend Server

```powershell
cd backend
uvicorn main:app --reload
```

Wait for: `Uvicorn running on http://0.0.0.0:8000`

---

## Step 5: Open Frontend Pages

Open in browser (use full file path or local server):

- **Register:** `frontend/src/pages/register.html`
- **Login:** `frontend/src/pages/login.html`
- **Dashboard:** `frontend/src/pages/dashboard.html` (after login)

---

## Complete Flow

```
1. Open register.html
   ↓
2. Enter email + password → Create Account
   ↓
3. Redirects to login.html
   ↓
4. Enter same credentials → Login
   ↓
5. Redirects to dashboard.html
   ↓
6. View user profile info
   ↓
7. Click Logout to end session
```

---

## API Endpoints (for testing)

**Swagger Docs:** http://localhost:8000/docs

### Register
```
POST http://localhost:8000/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Login
```
POST http://localhost:8000/auth/login
Content-Type: application/x-www-form-urlencoded

email=user@example.com&password=password123
```

### Get Current User (requires token)
```
GET http://localhost:8000/auth/me
Authorization: Bearer <access_token>
```

---

## File Structure

```
FPIIC_dev/
├── backend/
│   ├── main.py              ← App startup
│   ├── requirements.txt      ← Dependencies
│   ├── core/
│   │   ├── config.py        ← Settings
│   │   └── database.py      ← MySQL connection
│   ├── models/
│   │   └── user.py          ← Database model
│   ├── routers/
│   │   └── auth.py          ← All endpoints
│   ├── schemas/
│   │   └── user.py          ← Request/response validation
│   └── utils/
│       └── security.py      ← Password & JWT
│
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── index.html        ← Home
│       │   ├── register.html     ← Sign up page
│       │   ├── login.html        ← Login page
│       │   └── dashboard.html    ← User dashboard
│       ├── js/
│       │   ├── auth.js           ← Auth functions
│       │   ├── dashboard.js      ← Dashboard logic
│       │   └── script.js         ← Navigation
│       └── css/
│           └── main.css          ← All styling
│
├── .github/
│   └── copilot-instructions.md  ← AI agent guide
├── SETUP.md                     ← Detailed setup
└── README-QUICK.md              ← This file
```

---

## Troubleshooting

### ❌ "MySQL connection error"
- Check MySQL is running in XAMPP
- Check database `fpiic_beml` exists in phpMyAdmin
- Verify backend config.py has correct connection string

### ❌ "404 on /auth/login"
- Verify backend is running on http://localhost:8000
- Check network tab in browser (F12)
- Verify `API_BASE` in auth.js points to localhost:8000

### ❌ "401 Unauthorized on dashboard"
- Login again (token might be expired)
- Check localStorage in DevTools (F12 → Application)
- Verify access_token is being stored

### ❌ "Passwords don't match error on signup"
- Confirm both password fields are identical
- Password must be 6+ characters

### ❌ "Email already registered"
- Email already exists in database
- Use different email or delete from phpMyAdmin

---

## Test Accounts

After signup, use these credentials:
```
Email: test@fpiic.com
Password: testpass123
```

---

## Dashboard Features

✅ Display logged-in user email
✅ Show user ID and account status
✅ Display account creation date
✅ Active session tracking
✅ Session duration timer
✅ Refresh profile button
✅ Logout functionality
✅ Error/success notifications

---

## Next Steps

1. ✅ Complete signup/login/dashboard flow
2. Add more user fields (profile picture, phone, etc.)
3. Implement email verification
4. Add password reset functionality
5. Build admin panel
6. Deploy to production

---

## Security Reminders

⚠️ **Production Checklist:**
- [ ] Change SECRET_KEY in backend/core/config.py
- [ ] Use .env file for all secrets
- [ ] Enable HTTPS/SSL
- [ ] Add rate limiting
- [ ] Validate email addresses
- [ ] Add CSRF protection
- [ ] Log all auth events
- [ ] Regular database backups

---

## Support Files

- `SETUP.md` - Detailed setup & troubleshooting
- `.github/copilot-instructions.md` - AI agent knowledge base
- `backend/requirements.txt` - All Python packages needed

Happy coding! 🎉
