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
        window.location.href = 'auth.html';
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
            userGreeting.textContent = `Welcome back, ${user.full_name || user.username}!`;
        }

        // Update dashboard user info
        const userUsernameEl = document.getElementById('userUsername');
        if (userUsernameEl) userUsernameEl.textContent = user.username;
        const userIdEl = document.getElementById('userId');
        if (userIdEl) userIdEl.textContent = user.id || '-';
        const userEmailEl = document.getElementById('userEmail');
        if (userEmailEl) userEmailEl.textContent = user.email;
        const userFullNameEl = document.getElementById('userFullName');
        if (userFullNameEl) userFullNameEl.textContent = user.full_name;
        const userEmployeeIdEl = document.getElementById('userEmployeeId');
        if (userEmployeeIdEl) userEmployeeIdEl.textContent = user.employee_id;
        const userBemlUnitEl = document.getElementById('userBemlUnit');
        if (userBemlUnitEl) userBemlUnitEl.textContent = user.beml_unit;
        const userDepartmentEl = document.getElementById('userDepartment');
        if (userDepartmentEl) userDepartmentEl.textContent = user.department;
        const userDesignationEl = document.getElementById('userDesignation');
        if (userDesignationEl) userDesignationEl.textContent = user.designation;
        const userEmploymentTypeEl = document.getElementById('userEmploymentType');
        if (userEmploymentTypeEl) userEmploymentTypeEl.textContent = user.employment_type;
        const userStatusEl = document.getElementById('userStatus');
        if (userStatusEl) userStatusEl.textContent = user.is_active ? 'Active' : 'Inactive';
        const memberSinceEl = document.getElementById('memberSince');
        if (memberSinceEl) memberSinceEl.textContent = formatDate(user.created_at);

        // Update profile section
        const profileUsernameEl = document.getElementById('profileUsername');
        if (profileUsernameEl) profileUsernameEl.textContent = user.username;
        const profileEmailEl = document.getElementById('profileEmail');
        if (profileEmailEl) profileEmailEl.textContent = user.email;
        const profileFullNameEl = document.getElementById('profileFullName');
        if (profileFullNameEl) profileFullNameEl.textContent = user.full_name;
        const profileEmployeeIdEl = document.getElementById('profileEmployeeId');
        if (profileEmployeeIdEl) profileEmployeeIdEl.textContent = user.employee_id;
        const profileBemlUnitEl = document.getElementById('profileBemlUnit');
        if (profileBemlUnitEl) profileBemlUnitEl.textContent = user.beml_unit;
        const profileDepartmentEl = document.getElementById('profileDepartment');
        if (profileDepartmentEl) profileDepartmentEl.textContent = user.department;
        const profileDesignationEl = document.getElementById('profileDesignation');
        if (profileDesignationEl) profileDesignationEl.textContent = user.designation;
        const profileEmploymentTypeEl = document.getElementById('profileEmploymentType');
        if (profileEmploymentTypeEl) profileEmploymentTypeEl.textContent = user.employment_type;

        // Update extended profile information
        const empFullNameEl = document.getElementById('empFullName');
        if (empFullNameEl) empFullNameEl.textContent = user.full_name || '-';
        const empEmployeeIdEl = document.getElementById('empEmployeeId');
        if (empEmployeeIdEl) empEmployeeIdEl.textContent = user.employee_id || '-';
        const empDepartmentEl = document.getElementById('empDepartment');
        if (empDepartmentEl) empDepartmentEl.textContent = user.department || '-';
        const empDesignationEl = document.getElementById('empDesignation');
        if (empDesignationEl) empDesignationEl.textContent = user.designation || '-';
        const empBemlUnitEl = document.getElementById('empBemlUnit');
        if (empBemlUnitEl) empBemlUnitEl.textContent = user.beml_unit || '-';
        const empEmploymentTypeEl = document.getElementById('empEmploymentType');
        if (empEmploymentTypeEl) empEmploymentTypeEl.textContent = user.employment_type || '-';

        // Update session details
        const sessionUsernameEl = document.getElementById('sessionUsername');
        if (sessionUsernameEl) sessionUsernameEl.textContent = user.username || '-';
        const sessionLoginTimeEl = document.getElementById('sessionLoginTime');
        if (sessionLoginTimeEl) sessionLoginTimeEl.textContent = formatDate(user.created_at);

        // Mock stats (in real app, these would come from backend)
        const loginCountEl = document.getElementById('loginCount');
        if (loginCountEl) loginCountEl.textContent = user.login_count || 0;
        const subscribedAppsEl = document.getElementById('subscribedApps');
        if (subscribedAppsEl) subscribedAppsEl.textContent = '2'; // Mock data

    } catch (error) {
        console.error('Error loading user profile:', error);
        console.error('Response details:', error.response || 'No response');
        showError(`Failed to load user profile: ${error.message || 'Unknown error'}. Please try again.`);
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
    initSidebar();
    initHeader();
    loadUserProfile();
    startSessionTimer();
    setupLogoutHandler();
    setupRefreshHandler();
    setupChangePasswordHandler();
    setupModalHandlers();
});

// ========================================
// SIDEBAR & HEADER FUNCTIONALITY
// ========================================

/**
 * Initialize sidebar toggle and active link highlighting
 */
function initSidebar() {
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle && sidebar) {
        // Toggle sidebar collapse/expand on desktop
        sidebarToggle.addEventListener('click', () => {
            if (window.innerWidth > 1024) {
                sidebar.classList.toggle('collapsed');
            } else {
                // On mobile, toggle visibility
                sidebar.classList.toggle('active');
            }
        });
    }
    
    // Set active link based on current page
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const currentPage = window.location.pathname.split('/').pop();
    
    sidebarLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'dashboard.html')) {
            link.classList.add('active');
        }
        
        // Remove active class from other links when clicked
        link.addEventListener('click', () => {
            sidebarLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Close sidebar on mobile when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024 && sidebar && !sidebar.contains(e.target) && e.target !== sidebarToggle) {
            sidebar.classList.remove('active');
        }
    });
}

/**
 * Initialize header components (theme toggle, profile dropdown, search)
 */
function initHeader() {
    initThemeToggle();
    initProfileDropdown();
    initSearch();
}

/**
 * Theme Toggle Functionality
 */
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

/**
 * Update theme icon based on current theme
 */
function updateThemeIcon(theme) {
    const themeToggle = document.querySelector('.theme-toggle i');
    if (themeToggle) {
        themeToggle.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

/**
 * Profile Dropdown Functionality
 */
function initProfileDropdown() {
    const profileTrigger = document.querySelector('.profile-trigger');
    const profileMenu = document.querySelector('.profile-menu');
    
    if (!profileTrigger || !profileMenu) return;
    
    // Toggle dropdown on click
    profileTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        profileMenu.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!profileTrigger.contains(e.target) && !profileMenu.contains(e.target)) {
            profileMenu.classList.remove('active');
        }
    });
    
    // Close dropdown when selecting an option
    const menuLinks = profileMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            profileMenu.classList.remove('active');
        });
    });
}

/**
 * Search Functionality (Placeholder)
 */
function initSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (query.length > 2) {
            console.log('Search query:', query);
            // TODO: Implement search logic here
            // Example: Filter dashboard cards, search database, etc.
        }
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = e.target.value.trim();
            if (query) {
                console.log('Execute search for:', query);
                // TODO: Execute search action
            }
        }
    });
}
