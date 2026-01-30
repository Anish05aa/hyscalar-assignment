// js/login.js
const form = document.getElementById("loginForm");
const errorText = document.getElementById("error");

form.addEventListener("submit", async e => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (!res.ok) {
    errorText.innerText = data.message || "Login failed";
    return;
  }

  localStorage.setItem("userId", data.id);
  localStorage.setItem("role", data.role);

  if (data.role === "employee") {
    window.location.href = "employee.html";
  } else {
    window.location.href = "manager.html";
  }
});
