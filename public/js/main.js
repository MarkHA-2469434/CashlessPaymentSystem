document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop();

  if (currentPage === "login.html") setupLogin();
  else if (currentPage === "register.html") setupRegister();
  else if (currentPage === "client.html" || currentPage === "admin.html") setupDashboard();
});

//login
function setupLogin() {
  const form = document.getElementById("loginForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
     form.classList.add("was-validated"); 
     return; 
    }

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();


    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    // mockup gebruikerrs en admins
    const mockUsers = [
      { email: "admin@example.com", password: "admin123", role: "admin" },
      { email: "user@example.com", password: "user123", role: "user" },
    ];

    const user = mockUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid email or password.");
      return;
    }


    localStorage.setItem("role", user.role);
    localStorage.setItem("name", email.split("@")[0]);

    if (user.role === "admin") window.location.href = "admin.html";
    else window.location.href = "client.html";
  });
}

//register
function setupRegister() {
  const form = document.getElementById("registerForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Registration successful! You can now log in.");
    window.location.href = "login.html";
  });
}

// admin en client paginas
function setupDashboard() {
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name") || "User";

  if (!role) {
    alert("Please log in first.");
    window.location.href = "login.html";
    return;
  }

  const userNameSpan = document.getElementById("userName");
  if (userNameSpan) userNameSpan.textContent = name;

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.clear();
      window.location.href = "login.html";
    });
  }
}
