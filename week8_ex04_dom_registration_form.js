document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const usernameInput = document.getElementById("username");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");

  const usernameError = document.getElementById("usernameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");
  const formMessage = document.getElementById("formMessage");

  const inputs = [
    usernameInput,
    emailInput,
    passwordInput,
    confirmPasswordInput,
  ];
  const errors = [
    usernameError,
    emailError,
    passwordError,
    confirmPasswordError,
  ];

  function resetValidationState() {
    formMessage.textContent = "";
    errors.forEach((errorEl) => {
      errorEl.textContent = "";
    });
    inputs.forEach((inputEl) => {
      inputEl.style.borderColor = "";
    });
  }

  function setFieldError(inputEl, errorEl, message) {
    errorEl.textContent = message;
    inputEl.style.borderColor = "#c62828";
  }

  function clearFieldError(inputEl, errorEl) {
    errorEl.textContent = "";
    inputEl.style.borderColor = "";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    resetValidationState();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    let isValid = true;

    if (username === "") {
      setFieldError(usernameInput, usernameError, "Username cannot be empty.");
      isValid = false;
    } else {
      clearFieldError(usernameInput, usernameError);
    }

    if (email === "") {
      setFieldError(emailInput, emailError, "Email cannot be empty.");
      isValid = false;
    } else if (!email.includes("@")) {
      setFieldError(
        emailInput,
        emailError,
        'Email must contain an "@" symbol.',
      );
      isValid = false;
    } else {
      clearFieldError(emailInput, emailError);
    }

    if (password === "") {
      setFieldError(passwordInput, passwordError, "Password cannot be empty.");
      isValid = false;
    } else if (password.length < 6) {
      setFieldError(
        passwordInput,
        passwordError,
        "Password must be at least 6 characters long.",
      );
      isValid = false;
    } else {
      clearFieldError(passwordInput, passwordError);
    }

    if (confirmPassword === "") {
      setFieldError(
        confirmPasswordInput,
        confirmPasswordError,
        "Confirm Password cannot be empty.",
      );
      isValid = false;
    } else if (confirmPassword !== password) {
      setFieldError(
        confirmPasswordInput,
        confirmPasswordError,
        "Passwords do not match.",
      );
      isValid = false;
    } else {
      clearFieldError(confirmPasswordInput, confirmPasswordError);
    }

    if (isValid) {
      resetValidationState();
      formMessage.textContent = "Registration successful!";
      console.log("Registration Data:", { username, email });
    }
  });
});
