import { API_BASE, getAuthHeader } from '../utils/api.js';

/**
 * Show error modal with message
 */
function showError(message) {
    const errorModal = document.getElementById('errorModal');
    const errorMessage = document.getElementById('errorMessage');
    if (errorModal && errorMessage) {
        errorMessage.textContent = message;
        errorModal.style.display = 'block';
    }
}

/**
 * Show success modal with message
 */
function showSuccess(message) {
    const successModal = document.getElementById('successModal');
    const successMessage = document.getElementById('successMessage');
    if (successModal && successMessage) {
        successMessage.textContent = message;
        successModal.style.display = 'block';
    }
}

/**
 * Show/hide loading spinner
 */
function showSpinner(show = true) {
    const spinner = document.getElementById('spinner');
    if (spinner) {
        spinner.style.display = show ? 'block' : 'none';
    }
}

/**
 * Login user with email and password
 * Sends form-data to /auth/login endpoint
 */
export async function login(email, password) {
    try {
        showSpinner(true);
        
        const formData = new FormData();
        formData.append('email', email);
        formData.append('password', password);

        const resp = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            body: formData
        });

        if (!resp.ok) {
            const error = await resp.json().catch(() => ({ detail: 'Login failed' }));
            throw new Error(error.detail || 'Login failed');
        }

        const data = await resp.json();
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('token_type', data.token_type);
        
        showSpinner(false);
        return data;
    } catch (error) {
        showSpinner(false);
        showError(error.message || 'An error occurred during login');
        throw error;
    }
}

/**
 * Sign up a new user with email and password
 */
export async function signup(email, password) {
    try {
        showSpinner(true);

        const resp = await fetch(`${API_BASE}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (!resp.ok) {
            const error = await resp.json().catch(() => ({ detail: 'Signup failed' }));
            throw new Error(error.detail || 'Signup failed');
        }

        const data = await resp.json();
        showSpinner(false);
        return data;
    } catch (error) {
        showSpinner(false);
        showError(error.message || 'An error occurred during signup');
        throw error;
    }
}

// Authorization header helper is imported from `../utils/api.js`

/**
 * Fetch current user information from /auth/me endpoint
 */
export async function getCurrentUser() {
    try {
        const resp = await fetch(`${API_BASE}/auth/me`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...getAuthHeader()
            }
        });

        if (!resp.ok) {
            if (resp.status === 401) {
                // Token invalid, redirect to login
                localStorage.removeItem('access_token');
                localStorage.removeItem('token_type');
                window.location.href = 'login.html';
                return null;
            }
            throw new Error('Failed to fetch user information');
        }

        return await resp.json();
    } catch (error) {
        console.error('Error fetching user:', error);
        return null;
    }
}

/**
 * Logout user
 */
export function logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('token_type');
    window.location.href = 'login.html';
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated() {
    return !!localStorage.getItem('access_token');
}

/**
 * Redirect to login if not authenticated
 */
export function requireAuth() {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
    }
}

// ============================================
// LOGIN FORM HANDLER
// ============================================
const loginForm = document.getElementById('loginFormEl');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            await login(email, password);
            // Redirect to dashboard on successful login
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } catch (error) {
            // Error is already shown in showError()
            console.error('Login failed:', error);
        }
    });
}

// ============================================
// SIGNUP FORM HANDLER
// ============================================
const signupForm = document.getElementById('signupFormEl');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Validate password match
        if (password !== confirmPassword) {
            showError('Passwords do not match');
            return;
        }

        // Validate password strength
        if (password.length < 6) {
            showError('Password must be at least 6 characters long');
            return;
        }

        try {
            await signup(email, password);
            showSuccess('Account created successfully! Redirecting to login...');
            setTimeout(() => {
                // Switch to login tab after signup
                document.getElementById('login').click();
            }, 2000);
        } catch (error) {
            console.error('Signup failed:', error);
        }
    });
}

// ============================================
// MODAL HANDLERS
// ============================================

// Error modal
const closeErrorBtn = document.getElementById('closeError');
const errorOkBtn = document.getElementById('errorOkBtn');
const errorModal = document.getElementById('errorModal');

if (closeErrorBtn) closeErrorBtn.addEventListener('click', () => {
    if (errorModal) errorModal.style.display = 'none';
});

if (errorOkBtn) errorOkBtn.addEventListener('click', () => {
    if (errorModal) errorModal.style.display = 'none';
});

// Success modal
const closeSuccessBtn = document.getElementById('closeSuccess');
const successOkBtn = document.getElementById('successOkBtn');
const successModal = document.getElementById('successModal');

if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', () => {
    if (successModal) successModal.style.display = 'none';
});

if (successOkBtn) successOkBtn.addEventListener('click', () => {
    if (successModal) successModal.style.display = 'none';
});

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target === errorModal && errorModal) {
        errorModal.style.display = 'none';
    }
    if (e.target === successModal && successModal) {
        successModal.style.display = 'none';
    }
});
