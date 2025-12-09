// src/js/dashboard.js

import { getCurrentUser, logout, isAuthenticated } from './auth.js';
import { getAuthHeader, API_BASE } from '../utils/api.js';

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
 * Format date to readable string
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Load and display user information
 */
async function loadUserProfile() {
    // Check authentication
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
        return;
    }

    try {
        const user = await getCurrentUser();
        
        if (!user) {
            throw new Error('Failed to load user information');
        }

        // Update greeting
        const userGreeting = document.getElementById('userGreeting');
        if (userGreeting) {
            userGreeting.textContent = `Welcome back, ${user.email}!`;
        }

        // Update user information card
        document.getElementById('userEmail').textContent = user.email;
        document.getElementById('userId').textContent = user.id;
        document.getElementById('userStatus').textContent = user.is_active ? 'Active' : 'Inactive';
        document.getElementById('memberSince').textContent = formatDate(user.created_at);

    } catch (error) {
        console.error('Error loading user profile:', error);
        showError('Failed to load user profile. Please try again.');
    }
}

/**
 * Update session duration every minute
 */
function startSessionTimer() {
    const loginTime = new Date();
    
    setInterval(() => {
        const now = new Date();
        const diffMs = now - loginTime;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        
        const sessionTimeEl = document.getElementById('sessionTime');
        if (sessionTimeEl) {
            if (diffHours > 0) {
                sessionTimeEl.textContent = `${diffHours}h ${diffMins % 60}m`;
            } else {
                sessionTimeEl.textContent = `${diffMins}m`;
            }
        }
    }, 60000); // Update every minute
}

/**
 * Handle logout
 */
function setupLogoutHandler() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}

/**
 * Handle refresh profile button
 */
function setupRefreshHandler() {
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', async () => {
            refreshBtn.disabled = true;
            refreshBtn.textContent = 'Refreshing...';
            
            try {
                await loadUserProfile();
                showSuccess('Profile refreshed successfully!');
            } catch (error) {
                showError('Failed to refresh profile');
            } finally {
                refreshBtn.disabled = false;
                refreshBtn.textContent = 'Refresh Profile';
            }
        });
    }
}

/**
 * Handle change password button (placeholder)
 */
function setupChangePasswordHandler() {
    const changePasswordBtn = document.getElementById('changePasswordBtn');
    if (changePasswordBtn) {
        changePasswordBtn.addEventListener('click', () => {
            showError('Change password feature coming soon!');
        });
    }
}

/**
 * Setup modal handlers
 */
function setupModalHandlers() {
    const closeErrorBtn = document.getElementById('closeError');
    const errorOkBtn = document.getElementById('errorOkBtn');
    const errorModal = document.getElementById('errorModal');

    if (closeErrorBtn) closeErrorBtn.addEventListener('click', () => {
        if (errorModal) errorModal.style.display = 'none';
    });

    if (errorOkBtn) errorOkBtn.addEventListener('click', () => {
        if (errorModal) errorModal.style.display = 'none';
    });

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
}

/**
 * Initialize dashboard on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    loadUserProfile();
    startSessionTimer();
    setupLogoutHandler();
    setupRefreshHandler();
    setupChangePasswordHandler();
    setupModalHandlers();
});
