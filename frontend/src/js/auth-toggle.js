// auth-toggle.js - Handle login/signup form toggle animation

function initAuthToggle() {
    console.log("initAuthToggle called");
    
    const loginText = document.querySelector(".title-text .login");
    const signupText = document.querySelector(".title-text .signup");
    const formInner = document.querySelector(".form-container .form-inner");
    const titleText = document.querySelector(".title-text");
    const loginRadio = document.getElementById("login");
    const signupRadio = document.getElementById("signup");
    const signupLinks = document.querySelectorAll("form .signup-link a");

    console.log("Elements found:", {
        loginText: !!loginText,
        signupText: !!signupText,
        formInner: !!formInner,
        titleText: !!titleText,
        loginRadio: !!loginRadio,
        signupRadio: !!signupRadio,
        signupLinks: signupLinks.length
    });

    // Function to update form position
    function updateFormPosition() {
        console.log("updateFormPosition called, signupRadio.checked:", signupRadio?.checked);
        
        if (signupRadio?.checked) {
            // Show signup form
            if (formInner) formInner.style.marginLeft = "-50%";
            if (titleText) titleText.style.marginLeft = "-50%";
            console.log("Switched to signup");
        } else {
            // Show login form
            if (formInner) formInner.style.marginLeft = "0%";
            if (titleText) titleText.style.marginLeft = "0%";
            console.log("Switched to login");
        }
    }

    // Listen to radio button changes
    if (loginRadio) loginRadio.addEventListener("change", updateFormPosition);
    if (signupRadio) signupRadio.addEventListener("change", updateFormPosition);

    // Signup link in login form - trigger signup radio
    signupLinks.forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            if (signupRadio) {
                signupRadio.checked = true;
                // Trigger change event manually
                signupRadio.dispatchEvent(new Event('change'));
                updateFormPosition();
            }
        };
    });

    // Login link in signup form - trigger login radio
    signupLinks.forEach(link => {
        if (link.textContent.includes("Login")) {
            link.onclick = (e) => {
                e.preventDefault();
                if (loginRadio) {
                    loginRadio.checked = true;
                    loginRadio.dispatchEvent(new Event('change'));
                    updateFormPosition();
                }
            };
        }
    });

    // Initialize form position on page load
    updateFormPosition();
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthToggle);
} else {
    initAuthToggle();
}

// Export for module usage
export { initAuthToggle };
