// Email validation regex
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* LOGIN VALIDATION */
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let email = loginEmail.value.trim();
        let password = loginPassword.value.trim();

        loginEmailError.textContent = "";
        loginPasswordError.textContent = "";

        if (!isValidEmail(email)) {
            loginEmailError.textContent = "Enter a valid email";
            return;
        }

        if (password.length < 6) {
            loginPasswordError.textContent = "Password must be at least 6 characters";
            return;
        }

        alert("Login successful (UI validation only)");
    });
}

/* SIGNUP VALIDATION */
const signupForm = document.getElementById("signupForm");
if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = signupEmail.value.trim();
        let password = signupPassword.value.trim();

        nameError.textContent = "";
        signupEmailError.textContent = "";
        signupPasswordError.textContent = "";

        if (name === "") {
            nameError.textContent = "Name is required";
            return;
        }

        if (!isValidEmail(email)) {
            signupEmailError.textContent = "Enter a valid email";
            return;
        }

        if (password.length < 6) {
            signupPasswordError.textContent = "Password must be at least 6 characters";
            return;
        }

        if (password !== confirmPassword.value.trim()) {
            confirmPasswordError.textContent = "Passwords do not match";
            return;
        }
        

        alert("Signup successful (UI validation only)");
    });
}
