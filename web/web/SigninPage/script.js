const API = "http://127.0.0.1:8000";

const form = document.getElementById("loginForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    message.textContent = "Please enter your email and password.";
    return;
  }
  if (password.length < 8) {
    message.textContent = "Password must be at least 8 characters.";
    return;
  }

  try {
    const response = await fetch(`${API}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (response.status === 409) {
      message.textContent = "This email is already registered. Try logging in.";
      return;
    }
    if (response.status === 422) {
      message.textContent = "Enter a valid email and a password of 8 to 72 characters.";
      return;
    }
    if (!response.ok) {
      message.textContent = "Something went wrong. Try again.";
      return;
    }

    const data = await response.json();
    localStorage.setItem("token", data.access_token);
    localStorage.setItem("email", data.email);

    message.textContent = "Account created!";
    window.location.href = "../../statics%20Page/stat.html";
  } catch (error) {
    message.textContent = "Cannot reach the server. Is the backend running?";
  }
});