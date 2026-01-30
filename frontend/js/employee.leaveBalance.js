// js/employee.leaveBalance.js
document.addEventListener("DOMContentLoaded", loadLeaveBalance);

async function loadLeaveBalance() {

    const res = await fetch(
        "http://localhost:5000/leave/balance/me",
        { headers: authHeaders() }
    );

    if (!res.ok) {
        console.error("Failed to load leave balance");
        return;
    }

    const data = await res.json();

    const vacation = Number(data.vacation_days ?? 0);
    const sick = Number(data.sick_days ?? 0);
    const casual = Number(data.casual_days ?? 0);
    
    vacationCount.innerText = vacation;
    sickCount.innerText = sick;
    casualCount.innerText = casual;
    totalCount.innerText = vacation + sick + casual;
}

window.loadLeaveBalance = loadLeaveBalance;
