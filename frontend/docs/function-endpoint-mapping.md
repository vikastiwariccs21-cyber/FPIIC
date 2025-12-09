Function → Backend Endpoint Mapping

This file lists frontend JS functions and the backend endpoints they call, including expected request formats.

1) Auth (frontend: `frontend/src/js/auth.js`)
- `login(email, password)`
  - Calls: POST `http://localhost:8000/auth/login`
  - Request: form-data fields `email`, `password` (FormData)
  - Response: JSON `{ access_token, token_type }`
  - Stores token in `localStorage.access_token` and `localStorage.token_type`

- `signup(email, password)`
  - Calls: POST `http://localhost:8000/auth/signup`
  - Request: JSON `{ email, password }`
  - Response: JSON user object (Pydantic `User`)

- `getCurrentUser()`
  - Calls: GET `http://localhost:8000/auth/me`
  - Request: Header `Authorization: Bearer <token>`
  - Response: JSON user object (Pydantic `User`)

- `logout()`
  - Behavior: clears localStorage tokens and redirects to `login.html`.
  - Optional: You may POST to `http://localhost:8000/auth/logout` to verify token validity (not required).

2) Dashboard (frontend: `frontend/src/js/dashboard.js`)
- `loadUserProfile()` → uses `getCurrentUser()` to populate dashboard fields.
- `startSessionTimer()` → UI-only, keeps elapsed time since page load.
- `setupLogoutHandler()` → calls `logout()` from auth.js.
- `setupRefreshHandler()` → re-fetches profile via `getCurrentUser()`.

3) API Base
- Centralized in `frontend/src/utils/api.js` as `API_BASE = 'http://localhost:8000'`.
- `getAuthHeader()` is also exported from `utils/api.js` and used by frontend modules to attach the Bearer token header.

4) Notes & Debug Tips
- Ensure the backend server is running at `http://localhost:8000` and MySQL is running with the configured DB.
- For manual testing, use Swagger at `http://localhost:8000/docs`.
- If you change the backend port or host, update `API_BASE` in `frontend/src/utils/api.js`.

If you want, I can add automated frontend tests (Playwright or Cypress) to verify end-to-end auth flow in CI.
