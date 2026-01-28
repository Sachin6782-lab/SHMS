/************************************************
 * LOGIN SYSTEM (FIXED)
 ************************************************/
function login() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;

  if (u === "SACHIN" && p === "6782") {
    localStorage.setItem("user", "SACHIN");
    location.href = "index.html";
  } else {
    alert("❌ Invalid Username or Password");
  }
}

function logout() {
  localStorage.removeItem("user");
  location.href = "login.html";
}

/************************************************
 * PAGE PROTECTION
 ************************************************/
if (!location.pathname.includes("login")) {
  if (!localStorage.getItem("user")) {
    location.href = "login.html";
  }
}

/************************************************
 * DOCTORS (15)
 ************************************************/
const doctors = [
  { name: "Dr Arjun", specialization: "Cardiology" },
  { name: "Dr Bala", specialization: "Neurology" },
  { name: "Dr Karthik", specialization: "Orthopedics" },
  { name: "Dr Ravi", specialization: "Gynecology" },
  { name: "Dr Suresh", specialization: "Pulmonology" },
  { name: "Dr Meena", specialization: "Pediatrics" },
  { name: "Dr Priya", specialization: "Endocrinology" },
  { name: "Dr Divya", specialization: "Dermatology" },
  { name: "Dr Nisha", specialization: "Oncology" },
  { name: "Dr Santhosh", specialization: "Psychiatry" },
  { name: "Dr Rajesh", specialization: "ENT" },
  { name: "Dr Vijay", specialization: "Nephrology" },
  { name: "Dr Lakshmi", specialization: "Radiology" },
  { name: "Dr Anitha", specialization: "ICU" },
  { name: "Dr Ganesh", specialization: "General Medicine" }
];

/************************************************
 * PATIENTS (100)
 ************************************************/
const patientNames = [
  "Arjun","Bala","Karthik","Ravi","Suresh","Vignesh","Manoj","Santhosh","Raj","Vijay",
  "Meena","Priya","Divya","Nisha","Anitha","Lakshmi","Aarthi","Deepa","Revathi","Pavithra",
  "Kumar","Ganesh","Hari","Madhan","Saravanan","Selvi","Uma","Kala","Rani","Sivakumar",
  "Prakash","Senthil","Murugan","Ashok","Dinesh","Sathish","Gopi","Ramesh","Anand","Surya",
  "Keerthi","Monisha","Bhavani","Geetha","Janani","Mahalakshmi","Poornima","Sangeetha","Sudha","Thenmozhi",
  "Balaji","Chandru","Ezhil","Jagan","Kannan","Logesh","Naveen","Prabhu","Ranjith","Sekar",
  "Thiru","Uday","Varun","Yogesh","Zahir","Ajay","Bharath","Charan","Darshan","Eswar",
  "Farook","Govind","Harish","Imran","Joseph","Kishore","Lokesh","Mohan","Nithin","Omprakash",
  "Praveen","Qadir","Roshan","Shankar","Tamil","Umesh","Vasanth","Wasim","Xavier","Yash"
];

const conditions = [
  "ALS","Stroke","Cardiac","Diabetes","Hypertension",
  "Kidney Disease","Asthma","Cancer","Epilepsy","Infection"
];

const patients = patientNames.map((name, i) => ({
  name,
  condition: conditions[i % conditions.length],
  doctor: doctors[i % doctors.length].name,
  hr: 65 + Math.floor(Math.random() * 35),
  spo2: 94 + Math.floor(Math.random() * 6),
  temp: (36 + Math.random() * 2).toFixed(1),
  ecgIndex: 60 + Math.floor(Math.random() * 40)
}));

/************************************************
 * APPOINTMENTS (20)
 ************************************************/
const appointments = [];
for (let i = 0; i < 20; i++) {
  appointments.push({
    date: `2026-09-${10 + i}`,
    patient: patients[i].name,
    doctor: doctors[i % doctors.length].name,
    status: i % 3 === 0 ? "Critical" : i % 2 === 0 ? "Pending" : "Confirmed"
  });
}

/************************************************
 * REPORTS (50)
 ************************************************/
const reportTypes = ["EEG","ECG","MRI","CT","Blood Test"];
const reports = [];
for (let i = 0; i < 50; i++) {
  reports.push({
    patient: patients[i % patients.length].name,
    type: reportTypes[i % reportTypes.length],
    date: `2026-09-${1 + (i % 28)}`,
    status: i % 7 === 0 ? "Critical" : "Completed"
  });
}

/************************************************
 * PATIENT FILTER + PAGINATION
 ************************************************/
let currentPage = 1;
const rowsPerPage = 10;
let filteredPatients = [...patients];

function applyPatientFilters() {
  const search = document.getElementById("searchInput")?.value.toLowerCase() || "";
  const condition = document.getElementById("conditionFilter")?.value || "";
  const risk = document.getElementById("riskFilter")?.value || "";

  filteredPatients = patients.filter(p => {
    const nameMatch = p.name.toLowerCase().includes(search);
    const conditionMatch = !condition || p.condition === condition;

    let riskMatch = true;
    if (risk === "high") riskMatch = p.ecgIndex < 75;
    if (risk === "medium") riskMatch = p.ecgIndex >= 75 && p.ecgIndex < 90;
    if (risk === "normal") riskMatch = p.ecgIndex >= 90;

    return nameMatch && conditionMatch && riskMatch;
  });

  currentPage = 1;
  renderPatients();
}

function renderPatients() {
  const table = document.getElementById("patientTable");
  if (!table) return;

  table.innerHTML = `
    <tr>
      <th>Name</th><th>Condition</th><th>HR</th>
      <th>SpO₂</th><th>Temp</th><th>ECG Index</th>
    </tr>
  `;

  const start = (currentPage - 1) * rowsPerPage;
  const pagePatients = filteredPatients.slice(start, start + rowsPerPage);

  pagePatients.forEach(p => {
    if (p.ecgIndex < 70) showAlert(p);

    table.innerHTML += `
      <tr>
        <td>${p.name}</td>
        <td>${p.condition}</td>
        <td>${p.hr}</td>
        <td>${p.spo2}</td>
        <td>${p.temp}</td>
        <td style="font-weight:bold;color:${
          p.ecgIndex < 75 ? "red" :
          p.ecgIndex < 90 ? "orange" : "green"
        }">${p.ecgIndex}</td>
      </tr>
    `;
  });

  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(filteredPatients.length / rowsPerPage);
  const box = document.getElementById("pagination");
  if (!box) return;

  box.innerHTML = `
    <button onclick="prevPage()">Prev</button>
    Page ${currentPage} of ${totalPages}
    <button onclick="nextPage()">Next</button>
  `;
}

function nextPage() {
  if (currentPage < Math.ceil(filteredPatients.length / rowsPerPage)) {
    currentPage++;
    renderPatients();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    renderPatients();
  }
}

/************************************************
 * ALERT SYSTEM
 ************************************************/
function showAlert(p) {
  const alertBox = document.getElementById("alertBox");
  if (!alertBox) return;

  alertBox.innerText = `🚨 CRITICAL ECG ALERT – ${p.name} (${p.ecgIndex})`;
  alertBox.style.display = "block";

  setTimeout(() => {
    alertBox.style.display = "none";
  }, 4000);
}

/************************************************
 * AUTO LOAD TABLE DATA
 ************************************************/
document.addEventListener("DOMContentLoaded", () => {

  if (document.getElementById("doctorTable")) {
    doctors.forEach(d => {
      doctorTable.innerHTML += `<tr><td>${d.name}</td><td>${d.specialization}</td></tr>`;
    });
  }

  if (document.getElementById("patientTable")) {
    applyPatientFilters();
  }

  if (document.getElementById("appointmentTable")) {
    appointments.forEach(a => {
      appointmentTable.innerHTML += `
        <tr><td>${a.date}</td><td>${a.patient}</td>
        <td>${a.doctor}</td><td>${a.status}</td></tr>`;
    });
  }

  if (document.getElementById("reportTable")) {
    reports.forEach(r => {
      reportTable.innerHTML += `
        <tr><td>${r.patient}</td><td>${r.type}</td>
        <td>${r.date}</td><td>${r.status}</td></tr>`;
    });
  }
});

/************************************************
 * ANALYTICS DASHBOARD (Chart.js)
 ************************************************/
function loadAnalytics() {
  if (!document.getElementById("hrChart")) return;

  new Chart(hrChart, {
    type: "bar",
    data: {
      labels: patients.slice(0,10).map(p=>p.name),
      datasets: [{ label: "Heart Rate", data: patients.slice(0,10).map(p=>p.hr) }]
    }
  });

  new Chart(riskChart, {
    type: "pie",
    data: {
      labels: ["High","Medium","Normal"],
      datasets: [{
        data: [
          patients.filter(p=>p.ecgIndex<75).length,
          patients.filter(p=>p.ecgIndex>=75 && p.ecgIndex<90).length,
          patients.filter(p=>p.ecgIndex>=90).length
        ]
      }]
    }
  });
}

document.addEventListener("DOMContentLoaded", loadAnalytics);

/************************************************
 * SIGNAL GRAPHS
 ************************************************/
function drawSignal(id, freq) {
  const canvas = document.getElementById(id);
  if (!canvas) return;

  const data = Array.from({length:50},(_,i)=>Math.sin(i*freq)+Math.random()*0.2);

  new Chart(canvas,{
    type:"line",
    data:{labels:data.map((_,i)=>i),datasets:[{data,pointRadius:0}]},
    options:{plugins:{legend:{display:false}},scales:{x:{display:false},y:{display:false}}}
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  drawSignal("ecgChart",0.3);
  drawSignal("eegChart",0.1);
  drawSignal("emgChart",0.6);
  drawSignal("eogChart",0.2);
  drawSignal("ergChart",0.15);
});

/************************************************
 * EEG BLINK (ALS ASSISTIVE)
 ************************************************/
let blinkCount = 0;
function blink() {
  blinkCount++;
  document.getElementById("eegOutput").innerText =
    blinkCount === 1 ? "YES" :
    blinkCount === 2 ? "NO" : "HELP";
}
