// js/auth.js
const userId = localStorage.getItem("userId");
const role = localStorage.getItem("role");

if (!userId || !role) {
  window.location.href = "login.html";
}

function authHeaders(extra = {}) {
  return {
    "user-id": userId,
    "role": role,
    ...extra
  };
}

// expose globally
window.authHeaders = authHeaders;
window.userId = userId;
window.role = role;
