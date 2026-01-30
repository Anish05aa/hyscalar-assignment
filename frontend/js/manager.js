// js/manager-dashboard.js

// auth.js already validated login
if (role !== "manager") {
  alert("Access denied");
  window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", loadPendingLeaves);

// 1️⃣ Load pending leaves
async function loadPendingLeaves() {
  const res = await fetch(
    "http://localhost:5000/leave/pending",
    { headers: authHeaders() }
  );

  if (!res.ok) {
    alert("Failed to load pending leaves");
    return;
  }

  const leaves = await res.json();
  renderLeaves(leaves);
}

// 2️⃣ Render table
async function renderLeaves(leaves) {
  const tbody = document.querySelector("#pendingTable tbody");
  tbody.innerHTML = "";

  if (!leaves.length) {
    tbody.innerHTML =
      `<tr><td colspan="8">No pending leave requests</td></tr>`;
    return;
  }

  for (const l of leaves) {
    let balanceText = "N/A";

    // Safely fetch balance if employee_id exists
    if (l.employee_id) {
      const balance = await fetchLeaveBalance(l.employee_id);
      balanceText = `
        V:${balance.vacation_days}
        S:${balance.sick_days}
        C:${balance.casual_days}
      `;
    }

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${l.employee_name}</td>
      <td>${l.employee_email}</td>
      <td>${l.leave_type}</td>
      <td>${formatDate(l.start_date)}</td>
      <td>${formatDate(l.end_date)}</td>
      <td>${l.reason}</td>
      <td>${balanceText}</td>
      <td>
        <button onclick="approveLeave(${l.id})">Approve</button>
        <button onclick="rejectLeave(${l.id})">Reject</button>
      </td>
    `;
    tbody.appendChild(tr);
  }
}

// 3️⃣ Fetch employee leave balance (manager-only API)
async function fetchLeaveBalance(empId) {
  const res = await fetch(
    `http://localhost:5000/leave/balance/${empId}`,
    { headers: authHeaders() }
  );

  return await res.json();
}

// 4️⃣ Approve
async function approveLeave(id) {
  const comment = prompt("Enter approval comment:");
  if (comment === null) return; // user pressed cancel

  const res = await fetch(
    `http://localhost:5000/leave/approve/${id}`,
    {
      method: "PUT",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ manager_comment: comment })
    }
  );

  const data = await res.json();
  alert(data.message);
  loadPendingLeaves();
}



// 5️⃣ Reject

async function rejectLeave(id) {
  const comment = prompt("Enter rejection reason:");
  if (comment === null) return;

  const res = await fetch(
    `http://localhost:5000/leave/reject/${id}`,
    {
      method: "PUT",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ manager_comment: comment })
    }
  );

  const data = await res.json();
  alert(data.message);
  loadPendingLeaves();
}

// helper
function formatDate(dateStr) {
  return new Date(dateStr).toISOString().split("T")[0];
}
