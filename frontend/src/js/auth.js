import { API_BASE, getAuthHeader } from '../utils/api.js';

/**
 * Show error modal with message
 */
function showError(message) {
    const errorModal = document.getElementById('errorModal');
    const errorMessage = document.getElementById('errorMessage');
    if (errorModal && errorMessage) {
        // Ensure message is converted to string properly
        let displayMessage = message;
        if (typeof message === 'object' && message !== null) {
            displayMessage = message.message || message.detail || JSON.stringify(message);
        } else if (typeof message !== 'string') {
            displayMessage = String(message);
        }
        errorMessage.textContent = displayMessage;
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
        // Ensure message is converted to string properly
        let displayMessage = message;
        if (typeof message === 'object' && message !== null) {
            displayMessage = message.message || message.detail || JSON.stringify(message);
        } else if (typeof message !== 'string') {
            displayMessage = String(message);
        }
        successMessage.textContent = displayMessage;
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
 * Login user with username and password
 * Sends form-data to /auth/login endpoint
 */
export async function login(username, password) {
    try {
        showSpinner(true);
        
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);

        const resp = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            body: formData
        });

        if (!resp.ok) {
            let errorDetail = 'Login failed';
            try {
                const errorJson = await resp.json();
                errorDetail = errorJson.detail || errorJson.message || JSON.stringify(errorJson);
            } catch (e) {
                // Response is not JSON, try text
                try {
                    errorDetail = await resp.text() || 'Login failed';
                } catch (e2) {
                    errorDetail = 'Login failed';
                }
            }
            throw new Error(String(errorDetail));
        }

        const data = await resp.json();
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('token_type', data.token_type);
        
        showSpinner(false);
        return data;
    } catch (error) {
        showSpinner(false);
        const errorMsg = error instanceof Error ? error.message : String(error);
        showError(errorMsg || 'An error occurred during login');
        throw error;
    }
}

/**
 * Sign up a new user with details
 */
export async function signup(email, username, employee_id, full_name, date_of_birth, gender, beml_unit, department, designation, employment_type, password) {
    try {
        showSpinner(true);

        const resp = await fetch(`${API_BASE}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, username, employee_id, full_name, date_of_birth, gender, beml_unit, department, designation, employment_type, password })
        });

        if (!resp.ok) {
            let errorDetail = 'Signup failed';
            try {
                const errorJson = await resp.json();
                errorDetail = errorJson.detail || errorJson.message || JSON.stringify(errorJson);
            } catch (e) {
                // Response is not JSON, try text
                try {
                    errorDetail = await resp.text() || 'Signup failed';
                } catch (e2) {
                    errorDetail = 'Signup failed';
                }
            }
            throw new Error(String(errorDetail));
        }

        const data = await resp.json();
        showSpinner(false);
        return data;
    } catch (error) {
        showSpinner(false);
        const errorMsg = error instanceof Error ? error.message : String(error);
        showError(errorMsg || 'An error occurred during signup');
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
                window.location.href = 'auth.html';
                return null;
            }
            let errorText = await resp.text().catch(() => 'Unknown error');
            try {
                const errorJson = JSON.parse(errorText);
                errorText = errorJson.detail || errorText;
            } catch (e) {
                // Not JSON, use as is
            }
            throw new Error(`HTTP ${resp.status}: ${errorText}`);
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
    window.location.href = 'auth.html';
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
        window.location.href = 'auth.html';
    }
}

// ============================================
// LOGIN FORM HANDLER
// ============================================
const loginForm = document.getElementById('loginFormEl');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;

        try {
            await login(username, password);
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
        const username = document.getElementById('signupUsername').value;
        const employee_id = document.getElementById('signupEmployeeId').value;
        const full_name = document.getElementById('signupFullName').value;
        const date_of_birth = document.getElementById('signupDob').value || null;
        const gender = document.getElementById('signupGender').value || null;
        const beml_unit = document.getElementById('signupBemlUnit').value;
        const department = document.getElementById('signupDepartment').value;
        const designation = document.getElementById('signupDesignation').value;
        const employment_type = document.getElementById('signupEmploymentType').value;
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

        // Validate required fields
        if (!email || !username || !employee_id || !full_name || !beml_unit || !department || !designation || !employment_type) {
            showError('Please fill in all required fields');
            return;
        }

        try {
            await signup(email, username, employee_id, full_name, date_of_birth, gender, beml_unit, department, designation, employment_type, password);
            showSuccess('Account created successfully! Redirecting to login...');
            
            // Clear all signup form fields
            signupForm.reset();
            
            setTimeout(() => {
                // Switch to login tab after signup
                const loginRadio = document.getElementById('login');
                if (loginRadio) {
                    loginRadio.checked = true;
                    loginRadio.click();
                }
                
                // Also clear and focus login form
                const loginFormEl = document.getElementById('loginFormEl');
                if (loginFormEl) {
                    loginFormEl.reset();
                    const usernameField = document.getElementById('loginUsername');
                    if (usernameField) {
                        usernameField.focus();
                    }
                }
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
