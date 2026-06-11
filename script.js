const API = "http://localhost:5000";
let chart;

// ADD
async function addLead() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  await fetch(`${API}/leads`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, email })
  });

  loadLeads();
}

// LOAD
async function loadLeads() {
  const res = await fetch(`${API}/leads`);
  const data = await res.json();

  const newC = data.filter(l=>l.status==="new").length;
  const contactedC = data.filter(l=>l.status==="contacted").length;
  const convertedC = data.filter(l=>l.status==="converted").length;

  document.getElementById("total").innerText = data.length;
  document.getElementById("new").innerText = newC;
  document.getElementById("contacted").innerText = contactedC;
  document.getElementById("converted").innerText = convertedC;

  renderChart(newC, contactedC, convertedC);

  const container = document.getElementById("leads");

  container.innerHTML = data.map(l => `
    <div class="card">
      <h3>${l.name}</h3>
      <p>${l.email}</p>

      <select id="status-${l.id}">
        <option ${l.status==='new'?'selected':''}>new</option>
        <option ${l.status==='contacted'?'selected':''}>contacted</option>
        <option ${l.status==='converted'?'selected':''}>converted</option>
      </select>

      <div class="status ${l.status}">${l.status}</div>

      <textarea id="notes-${l.id}">${l.notes || ''}</textarea>

      <button onclick="updateLead(${l.id})">Save</button>
      <button onclick="deleteLead(${l.id})" style="background:red">Delete</button>
    </div>
  `).join("");
}

// UPDATE
async function updateLead(id) {
  const status = document.getElementById(`status-${id}`).value;
  const notes = document.getElementById(`notes-${id}`).value;

  await fetch(`${API}/leads/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ status, notes })
  });

  loadLeads();
}

// DELETE
async function deleteLead(id) {
  await fetch(`${API}/leads/${id}`, { method: "DELETE" });
  loadLeads();
}

// CHART
function renderChart(n, c, v) {
  const ctx = document.getElementById("chart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["New", "Contacted", "Converted"],
      datasets: [{
        label: "Leads",
        data: [n, c, v]
      }]
    }
  });
}

// DARK MODE
function toggleTheme() {
  document.body.classList.toggle("light");
  localStorage.setItem("theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
}

// LOAD THEME
(function () {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
  }
})();

loadLeads();