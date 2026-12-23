const API = "http://127.0.0.1:8000";

const form = document.getElementById("loginForm");
const message = document.getElementById("formMessage");
const signupLink = document.getElementById("signupLink");

// Le bouton "Sign Up" en haut mène à la page d'inscription
signupLink.href = "../SigninPage/index.html";

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // empêche la page de se recharger
  message.textContent = "";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    message.textContent = "Please enter your email and password.";
    return;
  }

  try {
    const response = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (response.status === 401) {
      message.textContent = "Invalid email or password.";
      return;
    }
    if (response.status === 422) {
      message.textContent = "Enter a valid email and a password of at least 8 characters.";
      return;
    }
    if (!response.ok) {
      message.textContent = "Something went wrong. Try again.";
      return;
    }

    const data = await response.json();
    localStorage.setItem("token", data.access_token);
    localStorage.setItem("email", data.email);

    message.textContent = "Logged in!";
    // Après la connexion, on va vers la page statistiques (à changer si besoin)
    window.location.href = "../../statics%20Page/stat.html";
  } catch (error) {
    message.textContent = "Cannot reach the server. Is the backend running?";
  }
});