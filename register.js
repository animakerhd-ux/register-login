const registerForm = document.getElementById("registerForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const usernameErrors = document.getElementById("usernameErrors");
const emailErrors = document.getElementById("emailErrors");
const passwordErrors = document.getElementById("passwordErrors");
const confirmErrors = document.getElementById("confirmErrors");
const successMsg = document.getElementById("successMsg");

// Toggle password visibility
document.querySelectorAll(".toggle-password").forEach(icon => {
  icon.addEventListener("click", () => {
    const targetId = icon.getAttribute("data-target");
    const input = document.getElementById(targetId);
    if (input.type === "password") {
      input.type = "text";
      icon.textContent = "🙈";
    } else {
      input.type = "password";
      icon.textContent = "👁️";
    }
    icon.classList.toggle("rotate");
  });
});

function showError(container, message) {
  const p = document.createElement("p");
  p.classList.add("error");
  p.innerText = message;
  container.appendChild(p);
}

function storeUserData(username, email, password) {
  const userData = { username, email, password };
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(userData);
  localStorage.setItem("users", JSON.stringify(users));
  console.log("User  data stored:", users);
}

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Clear previous errors and messages
  usernameErrors.innerHTML = "";
  emailErrors.innerHTML = "";
  passwordErrors.innerHTML = "";
  confirmErrors.innerHTML = "";
  successMsg.style.display = "none";

  const user = username.value.trim();
  const mail = email.value.trim();
  const pass = password.value;
  const confirm = confirmPassword.value;
  let valid = true;

  // Username validation
  if (user === "") {
    showError(usernameErrors, "Username is required.");
    valid = false;
  } else if (user.length < 3 || user.length > 20) {
    showError(usernameErrors, "Username must be between 3 and 20 characters.");
    valid = false;
  }

  // Email validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(mail)) {
    showError(emailErrors, "Please enter a valid email address.");
    valid = false;
  }

  // Password validation
  if (pass.length < 8) {
    showError(passwordErrors, "Password must be at least 8 characters long.");
    valid = false;
  }
  if (pass.length > 15) {
    showError(passwordErrors, "Password must not exceed 15 characters.");
    valid = false;
  }
  if (!/[A-Z]/.test(pass)) {
    showError(passwordErrors, "Password must contain at least one uppercase letter.");
    valid = false;
  }
  if (!/[a-z]/.test(pass)) {
    showError(passwordErrors, "Password must contain at least one lowercase letter.");
    valid = false;
  }
  if (!/[0-9]/.test(pass)) {
    showError(passwordErrors, "Password must contain at least one number.");
    valid = false;
  }
  if (!/[@$!%*?&]/.test(pass)) {
    showError(passwordErrors, "Password must contain at least one special character (@$!%*?&).");
    valid = false;
  }

  // Confirm password validation
  if (pass !== confirm) {
    showError(confirmErrors, "Passwords do not match.");
    valid = false;
  }

  if (!valid) return;

  // Check if username or email already exists (case insensitive)
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const userExists = users.some(u => u.username.toLowerCase() === user.toLowerCase() || u.email.toLowerCase() === mail.toLowerCase());
  if (userExists) {
    showError(usernameErrors, "Username or email already registered.");
    showError(emailErrors, "Username or email already registered.");
    return;
  }

  // Store user data
  storeUserData(user, mail, pass);

  successMsg.style.display = "block";
  successMsg.style.animation = "slideDown 0.6s ease forwards";

  registerForm.reset();

  // Redirect to login page after 1.5 seconds
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
});