Integration README — FPIIC BEML

Goal
- Provide quick steps to run the backend, serve the frontend, and verify end-to-end authentication (signup/login/dashboard).

Prerequisites
- Python 3.10+ (recommended 3.11 or 3.13)
- XAMPP MySQL running and a database named `fpiic_beml` created (or change DB URL in `backend/core/config.py`).
- Install Python packages into a virtualenv.

Backend setup
1. Open PowerShell and create a venv (optional but recommended):

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

2. Ensure MySQL is running (XAMPP Control Panel) and create `fpiic_beml` database in phpMyAdmin.
3. (Optional) Create a `.env` file in `backend/` to override `SECRET_KEY` or `DATABASE_URL`.
4. Run the backend API:

```powershell
uvicorn main:app --reload --port 8000
```

- Open Swagger docs at `http://localhost:8000/docs` to test endpoints manually.

Frontend setup
1. From the project root run a simple static server in `frontend`:

```powershell
cd frontend
python -m http.server 8000
```

2. Open pages in your browser (web app, not mobile):
- `http://localhost:8000/src/pages/index.html`
- `http://localhost:8000/src/pages/login.html`
- `http://localhost:8000/src/pages/register.html`
- `http://localhost:8000/src/pages/dashboard.html`

Notes on API endpoints and frontend integration
- `POST /auth/signup` — expects JSON: `{ "email": "...", "password": "..." }`. Called by `signup()` in `frontend/src/js/auth.js`.
- `POST /auth/login` — expects form-data fields `email`, `password`. Called by `login()` in `frontend/src/js/auth.js` (sends `FormData`). Returns `{ access_token, token_type }`.
- `GET /auth/me` — protected route; include header `Authorization: Bearer <token>`. Called by `getCurrentUser()` in `frontend/src/js/auth.js` and used by `dashboard.js`.
- `POST /auth/logout` — protected; frontend removes token client-side and optionally calls this endpoint if desired.

Troubleshooting
- If `Import 'sqlalchemy' could not be resolved` appears in your editor, ensure you're using the same Python interpreter where packages were installed (activate venv in editor or terminal).
- CORS is enabled in `main.py` for development (`allow_origins=['*']`). For production, restrict it to your frontend origin.
- If tokens fail to authenticate, check `SECRET_KEY` consistency between environments and the system clock on your machine.

Next steps I can take for you
- Add a small scripts to package frontend assets and a single run command.
- Create an `nginx` config or production-ready launch script.
- Reintroduce parts of the original theme carefully into `main-extras.css` and include it in pages.

