// Form toggle functionality
const loginText = document.querySelector(".title-text .login");
const loginForm = document.querySelector("form.login");
const loginBtn = document.querySelector("label.login");
const signupBtn = document.querySelector("label.signup");
const signupLink = document.querySelector("form .signup-link a");
const loginLink = document.querySelectorAll("form .signup-link a")[1];

// Signup button click - show signup form
if (signupBtn && loginForm && loginText) {
    signupBtn.onclick = (() => {
        loginForm.style.marginLeft = "-50%";
        loginText.style.marginLeft = "-50%";
    });
}

// Login button click - show login form
if (loginBtn && loginForm && loginText) {
    loginBtn.onclick = (() => {
        loginForm.style.marginLeft = "0%";
        loginText.style.marginLeft = "0%";
    });
}

// Signup link in login form
if (signupLink && signupBtn) {
    signupLink.onclick = (() => {
        signupBtn.click();
        return false;
    });
}

// Login link in signup form
if (loginLink && loginBtn) {
    loginLink.onclick = (() => {
        loginBtn.click();
        return false;
    });
}
