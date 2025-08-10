const VALID_USER = "admin";
const VALID_PASS = "1234";

function isLoggedIn() {
  return localStorage.getItem("logged") === "true";
}

(function guard() {
  const onDashboard = location.pathname.endsWith("dashboard.html");
  if (onDashboard && !isLoggedIn()) {
    location.href = "./index.html";
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const errorEl = document.getElementById("error");
  const logoutBtn = document.getElementById("logout-btn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;

      if (username === VALID_USER && password === VALID_PASS) {
        localStorage.setItem("logged", "true");
        location.href = "./dashboard.html";
      } else {
        errorEl.style.display = "block";
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("logged");
      location.href = "./index.html";
    });
  }
});
