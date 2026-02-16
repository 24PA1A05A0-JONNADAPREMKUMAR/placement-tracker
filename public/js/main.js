const API = "http://localhost:3000";

// SIGNUP
async function signup(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  const res = await fetch("/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  alert(await res.text());
  window.location = "/login.html";
}


// LOGIN
async function login(e) {
  e.preventDefault();

  const data = {
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  const res = await fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include"
  });

  alert(await res.text());
  window.location = "/dashboard.html";
}


// ADD APPLICATION
async function addApplication(e) {
  e.preventDefault();

  const data = {
    company: document.getElementById("company").value,
    role: document.getElementById("role").value,
    status: document.getElementById("status").value,
    date: document.getElementById("date").value,
    notes: document.getElementById("notes").value
  };

  const res = await fetch("/app/addApplication", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include"
  });

  alert(await res.text());

  window.location = "/dashboard.html";
}



// LOAD DASHBOARD STATS
async function loadStats(){
  const res = await fetch(`${API}/app/dashboard`,{
    credentials:"include"
  });

  const data = await res.json();
  total.innerText = data.total;
  interview.innerText = data.interview;
  rejected.innerText = data.rejected;
  offer.innerText = data.offer;
}

async function logout() {
  await fetch("/logout", { credentials: "include" });
  window.location = "/login.html";
}

async function checkAuth() {
  const res = await fetch("/app/dashboard", { credentials: "include" });
  if (res.status === 401) {
    window.location = "/login.html";
  }
}
