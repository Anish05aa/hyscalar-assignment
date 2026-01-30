document.addEventListener("DOMContentLoaded", () => {
    loadMyLeaves();
});


async function loadMyLeaves() {
    const res = await fetch(
        "http://localhost:5000/leave/my",
        { headers: authHeaders() }
    );

    const leaves = await res.json();
    if (!Array.isArray(leaves)) return;

    const tbody = document.querySelector("#leaveTable tbody");
    tbody.innerHTML = "";

    if (leaves.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4">No leaves found</td></tr>`;
        return;
    }

    leaves.forEach(l => {
        const tr = document.createElement("tr");

        let statusClass = "";

        if (l.status === "approved") statusClass = "status-approved";
        else if (l.status === "rejected") statusClass = "status-rejected";
        else statusClass = "status-pending";

        const statusText =
            l.status === "approved"
                ? "Approved"
                : l.status === "rejected"
                    ? "Rejected"
                    : "Pending";


        tr.innerHTML = `
    <td>${l.start_date.split("T")[0]}</td>
    <td>${l.end_date.split("T")[0]}</td>
    <td>${l.reason}</td>
    <td class="${statusClass}">${statusText}</td>
  `;

        tbody.appendChild(tr);
    });
}

window.loadMyLeaves = loadMyLeaves;

