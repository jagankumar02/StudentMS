// ==========================
// Get Elements
// ==========================

const loginForm = document.getElementById("loginForm");

const username = document.getElementById("username");

const password = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");


// ==========================
// Show / Hide Password
// ==========================

togglePassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

});


// ==========================
// Login Validation
// ==========================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const user = username.value.trim();

    const pass = password.value.trim();

    if (user === "") {

        alert("Please enter username.");

        username.focus();

        return;

    }

    if (pass === "") {

        alert("Please enter password.");

        password.focus();

        return;

    }

    if (pass.length < 6) {

        alert("Password must be at least 6 characters.");

        password.focus();

        return;

    }

    alert("Login Successful ✅");

    // Dashboard Page
    window.location.href = "deshboard.html";

});