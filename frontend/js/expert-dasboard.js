function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

// Start session demo
document.querySelectorAll(".session-card button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Session started (demo)");
    window.location.href = "consultation.html";
  });
});
