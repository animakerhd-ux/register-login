const loginForm = document.getElementById("loginForm");
const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");
const loginUsernameErrors = document.getElementById("loginUsernameErrors");
const loginPasswordErrors = document.getElementById("loginPasswordErrors");
const loginSuccessMsg = document.getElementById("loginSuccessMsg");
const loginErrorMsg = document.getElementById("loginErrorMsg");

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

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Clear previous errors and messages
  loginUsernameErrors.innerHTML = "";
  loginPasswordErrors.innerHTML = "";
  loginSuccessMsg.style.display = "none";
  loginErrorMsg.style.display = "none";

  const loginUser   = loginUsername.value.trim();
  const loginPass = loginPassword.value;
  let valid = true;

  if (loginUser   === "") {
    showError(loginUsernameErrors, "Username or email is required.");
    valid = false;
  }
  if (loginPass === "") {
    showError(loginPasswordErrors, "Password is required.");
    valid = false;
  }

  if (!valid) return;

  // Retrieve users from localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Find user by username or email (case insensitive) and password
  const foundUser   = users.find(u =>
    (u.username.toLowerCase() === loginUser .toLowerCase() || u.email.toLowerCase() === loginUser .toLowerCase()) &&
    u.password === loginPass
  );

  if (foundUser ) {
    loginSuccessMsg.style.display = "block";
    loginSuccessMsg.style.animation = "slideDown 0.6s ease forwards";
    loginErrorMsg.style.display = "none";
    loginForm.reset();

    // Redirect to welcome page after 1.5 seconds
    setTimeout(() => {
      window.location.href = "welcome.html";
    }, 1500);
  } else {
    loginErrorMsg.textContent = "Invalid username/email or password.";
    loginErrorMsg.style.display = "block";
  }
});