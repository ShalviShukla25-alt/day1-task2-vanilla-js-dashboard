const records = [
  { name: "Website Redesign", category: "Design", status: "Active", date: "2026-12-10" },
  { name: "Mobile App", category: "Development", status: "Pending", date: "2026-12-12" },
  { name: "Social Media Campaign", category: "Marketing", status: "Active", date: "2026-12-14" },
  { name: "Dashboard UI", category: "Design", status: "Pending", date: "2026-12-16" },
  { name: "API Integration", category: "Development", status: "Active", date: "2026-12-18" }
];

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const statusFilter = document.getElementById("status-filter");
const recordsBody = document.getElementById("records-body");
const emptyMessage = document.getElementById("empty-message");

function renderDashboard() {
  const search = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const status = statusFilter.value;

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.name.toLowerCase().includes(search);
    const matchesCategory = category === "all" || record.category === category;
    const matchesStatus = status === "all" || record.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  recordsBody.innerHTML = "";

  filteredRecords.forEach(record => {
    const row = document.createElement("tr");

    [record.name, record.category].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const statusCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "status " + record.status;
    badge.textContent = record.status;
    statusCell.appendChild(badge);
    row.appendChild(statusCell);

    const dateCell = document.createElement("td");
    dateCell.textContent = record.date;
    row.appendChild(dateCell);

    recordsBody.appendChild(row);
  });

  emptyMessage.hidden = filteredRecords.length !== 0;

  document.getElementById("total-count").textContent = records.length;
  document.getElementById("active-count").textContent =
    records.filter(r => r.status === "Active").length;
  document.getElementById("pending-count").textContent =
    records.filter(r => r.status === "Pending").length;
}

searchInput.addEventListener("input", renderDashboard);
categoryFilter.addEventListener("change", renderDashboard);
statusFilter.addEventListener("change", renderDashboard);

document.getElementById("add-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name-input").value.trim();
  const category = document.getElementById("new-category").value;
  const status = document.getElementById("new-status").value;

  if (!name) return;

  records.push({
    name,
    category,
    status,
    date: new Date().toISOString().slice(0, 10)
  });

  this.reset();
  renderDashboard();
});

document.getElementById("export-btn").addEventListener("click", function() {
  const headers = ["Name", "Category", "Status", "Date"];
  const rows = records.map(record =>
    [record.name, record.category, record.status, record.date]
  );

  const csv = [headers, ...rows]
    .map(row => row.map(value =>
      '"' + String(value).replace(/"/g, '""') + '"'
    ).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "taskflow-records.csv";
  link.click();

  URL.revokeObjectURL(url);
});

renderDashboard();