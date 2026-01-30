document.addEventListener("DOMContentLoaded", async () => {
  const calendarEl = document.getElementById("calendar");

  const res = await fetch("http://localhost:5000/leave/calendar", {
    headers: authHeaders()
  });

  if (!res.ok) {
    alert("Failed to load leave calendar");
    return;
  }

  const leaves = await res.json();

  const events = leaves.map(l => ({
    title: `${l.employee_name} (${l.leave_type})`,
    start: l.start_date.split("T")[0],
    end: addOneDay(l.end_date),
    color: getColor(l.leave_type)
  }));

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: "dayGridMonth",
    height: "auto",
    events
  });

  calendar.render();
});

// helpers
function addOneDay(dateStr) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

function getColor(type) {
  if (type === "vacation") return "#1976d2";
  if (type === "sick") return "#d32f2f";
  return "#388e3c"; // casual
}
