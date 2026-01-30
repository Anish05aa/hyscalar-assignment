// js/employee.applyLeave.js
document.getElementById("leaveForm").addEventListener("submit", async e => {
  e.preventDefault();


  document.getElementById("leaveForm").addEventListener("submit", async e => {
    e.preventDefault();

    const type = leaveType.value;

    let available = 0;
    if (type === "vacation") available = Number(vacationCount.innerText);
    if (type === "sick") available = Number(sickCount.innerText);
    if (type === "casual") available = Number(casualCount.innerText);

    if (available <= 0) {
      alert(`You have no ${type} leaves left`);
      return;
    }

    // ✅ ONLY AFTER THIS → API CALL
    const body = {
      leave_type: type,
      start_date: startDate.value,
      end_date: endDate.value,
      reason: reason.value
    };

    const res = await fetch("http://localhost:5000/leave/apply", {
      method: "POST",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(body)
    });

    const data = await res.json();
    alert(data.message);

    loadMyLeaves();
    loadLeaveBalance();
  });

  const body = {
    leave_type: leaveType.value,
    start_date: startDate.value,
    end_date: endDate.value,
    reason: reason.value
  };

  const res = await fetch(
    "http://localhost:5000/leave/apply",
    {
      method: "POST",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(body)
    }
  );

  const data = await res.json();
  alert(data.message);

  loadMyLeaves();
  loadLeaveBalance();
});
window.loadMyLeaves = loadMyLeaves;
