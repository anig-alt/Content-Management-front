// ========== CONFIGURATION ==========
// Change this to your backend URL
// Examples:
// - Local: "http://localhost:3000"
// - Production: "https://your-api-domain.com"
// - Different port: "http://localhost:5000"
const API = "http://localhost:3000";

let token = localStorage.getItem("token");

// Elements - will be initialized when DOM is ready
let authSection, contactsSection, contactsList, logoutBtn, authMsg;

// Wait for DOM to be ready
document.addEventListener("DOMContentLoaded", () => {
  authSection = document.getElementById("auth");
  contactsSection = document.getElementById("contactsSection");
  contactsList = document.getElementById("contactsList");
  logoutBtn = document.getElementById("logoutBtn");
  authMsg = document.getElementById("authMsg");

  // Init
  if (token) showContacts();

  logoutBtn.onclick = () => {
    localStorage.removeItem("token");
    token = null;
    authSection.classList.remove("hidden");
    contactsSection.classList.add("hidden");
    logoutBtn.classList.add("hidden");
  };
});

// ---------- AUTH ----------

async function register() {
  await auth("/auth/register");
}

async function login() {
  await auth("/auth/login");
}

async function auth(endpoint) {
  authMsg.textContent = "";
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // Validation
  if (!email || !password) {
    authMsg.textContent = "Please fill in all fields";
    return;
  }

  try {
    const res = await fetch(API + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      authMsg.textContent = data.message || "An error occurred";
      return;
    }

    token = data.token;
    localStorage.setItem("token", token);
    
    // Clear form
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    
    showContacts();
  } catch (error) {
    console.error("Auth error:", error);
    if (error.message.includes("Failed to fetch") || error.message.includes("NetworkError")) {
      authMsg.textContent = "Cannot connect to server. Make sure your backend is running at " + API;
    } else {
      authMsg.textContent = "Connection error. Please try again.";
    }
  }
}

// ---------- CONTACTS ----------

async function showContacts() {
  authSection.classList.add("hidden");
  contactsSection.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");
  await loadContacts();
}

async function loadContacts() {
  contactsList.innerHTML = "<div style='text-align: center; padding: 20px; color: #718096;'>Loading contacts...</div>";

  try {
    const res = await fetch(API + "/contacts", {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (res.status === 401) {
      // Token expired or invalid
      localStorage.removeItem("token");
      token = null;
      authSection.classList.remove("hidden");
      contactsSection.classList.add("hidden");
      logoutBtn.classList.add("hidden");
      authMsg.textContent = "Session expired. Please login again.";
      return;
    }

    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }

    const contacts = await res.json();

    contactsList.innerHTML = "";

    if (contacts.length === 0) {
      contactsList.innerHTML = "<div style='text-align: center; padding: 20px; color: #718096;'>No contacts yet. Add one above!</div>";
      return;
    }

    contacts.forEach(c => {
      const div = document.createElement("div");
      div.className = "contact";

      // Escape HTML to prevent XSS
      const safeName = escapeHtml(c.name || "");
      const safePhone = escapeHtml(c.phone || "");
      const safeEmail = escapeHtml(c.email || "");
      const safeId = escapeHtml(c.id || "");

      div.innerHTML = `
        <h3>${safeName}</h3>
        ${safePhone ? `<small>${safePhone}</small>` : ""}
        ${safeEmail ? `<small>${safeEmail}</small>` : ""}
        <button onclick="editContact('${safeId}', '${safeName}', '${safePhone}', '${safeEmail}')">Edit</button>
      `;

      contactsList.appendChild(div);
    });
  } catch (error) {
    console.error("Load contacts error:", error);
    contactsList.innerHTML = `<div style='text-align: center; padding: 20px; color: #e53e3e;'>
      Error loading contacts. ${error.message.includes("Failed to fetch") ? "Check if backend is running at " + API : error.message}
    </div>`;
  }
}

// Helper function to escape HTML
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

async function createContact() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("contactEmail").value.trim();

  if (!name) {
    alert("Please enter a name");
    return;
  }

  try {
    const res = await fetch(API + "/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ name, phone, email })
    });

    if (!res.ok) {
      const data = await res.json();
      alert(data.message || "Failed to create contact");
      return;
    }

    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("contactEmail").value = "";

    await loadContacts();
  } catch (error) {
    console.error("Create contact error:", error);
    alert("Error creating contact. Check if backend is running.");
  }
}

// ---------- EDIT ----------

async function editContact(id, name, phone, email) {
  const newName = prompt("Name", name);
  if (!newName || !newName.trim()) return;

  const newPhone = prompt("Phone", phone || "");
  const newEmail = prompt("Email", email || "");

  try {
    const res = await fetch(`${API}/contacts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        name: newName.trim(),
        phone: newPhone.trim(),
        email: newEmail.trim()
      })
    });

    if (!res.ok) {
      const data = await res.json();
      alert(data.message || "Failed to update contact");
      return;
    }

    await loadContacts();
  } catch (error) {
    console.error("Edit contact error:", error);
    alert("Error updating contact. Check if backend is running.");
  }
}
