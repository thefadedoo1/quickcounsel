const API = "http://localhost:5000/api/auth";

// REGISTER
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async e => {
    e.preventDefault();

    const form = e.target;
    const data = Object.fromEntries(new FormData(form));

    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role
      })
    });

    const result = await res.json();
    alert(result.message || "Registered");

    window.location.href = "login.html";
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target));

    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.email,
        password: data.password
      })
    });

    const result = await res.json();
    if (!res.ok) {
      alert(result.msg);
      return;
    }

    localStorage.setItem("token", result.token);
    localStorage.setItem("role", result.role);
    localStorage.setItem("loggedIn", "true");

    if (result.role === "expert") {
      window.location.href = "expert-dashboard.html";
    } else {
      window.location.href = "dashboard.html";
    }
  });
}

// TOGGLE EXPERT FIELDS
const roleRadios = document.getElementsByName("role");
const expertFields = document.getElementById("expertFields");

if (roleRadios && expertFields) {
  roleRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      expertFields.style.display =
        radio.value === "expert" && radio.checked ? "block" : "none";
    });
  });
}
