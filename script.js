const STORAGE_KEY = "diario-de-bordo:entries";

const form = document.getElementById("entry-form");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const dateInput = document.getElementById("date");
const entriesList = document.getElementById("entries-list");
const emptyState = document.getElementById("empty-state");
const entryCount = document.getElementById("entry-count");
const statusBadge = document.getElementById("status-badge");
const installBtn = document.getElementById("install-btn");

dateInput.valueAsDate = new Date();

function getEntries() {
  const raw = localStorage.getItem(STORAGE_KEY);
  try {
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Erro ao ler entradas do localStorage:", e);
    return [];
  }
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function addEntry(entry) {
  const entries = getEntries();
  entries.unshift(entry); 
  saveEntries(entries);
}

function removeEntry(id) {
  const entries = getEntries().filter((entry) => entry.id !== id);
  saveEntries(entries);
}

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

function renderEntries() {
  const entries = getEntries();

  entriesList.innerHTML = "";
  entryCount.textContent = entries.length;
  emptyState.style.display = entries.length === 0 ? "block" : "none";

  entries.forEach((entry) => {
    const li = document.createElement("li");
    li.className = "entry-item";
    li.innerHTML = `
      <div class="entry-content">
        <span class="entry-date">${formatDate(entry.date)}</span>
        <h3>${escapeHtml(entry.title)}</h3>
        <p>${escapeHtml(entry.description)}</p>
      </div>
      <button class="delete-btn" data-id="${entry.id}">Remover</button>
    `;
    entriesList.appendChild(li);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const entry = {
    id: Date.now().toString(),
    title: titleInput.value.trim(),
    description: descriptionInput.value.trim(),
    date: dateInput.value,
  };

  if (!entry.title || !entry.description || !entry.date) return;

  addEntry(entry);
  renderEntries();
  form.reset();
  dateInput.valueAsDate = new Date();
  titleInput.focus();
});

entriesList.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    const id = event.target.getAttribute("data-id");
    removeEntry(id);
    renderEntries();
  }
});

function updateOnlineStatus() {
  if (navigator.onLine) {
    statusBadge.textContent = "🟢 Online";
    statusBadge.classList.remove("offline");
  } else {
    statusBadge.textContent = "🔴 Offline (dados salvos localmente)";
    statusBadge.classList.add("offline");
  }
}

window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("service-worker.js")
      .then((reg) => console.log("Service Worker registrado:", reg.scope))
      .catch((err) => console.error("Erro ao registrar Service Worker:", err));
  });
}

let deferredPrompt;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;

  installBtn.hidden = true;
  deferredPrompt.prompt();

  const { outcome } = await deferredPrompt.userChoice;
  console.log(`Usuário respondeu ao prompt de instalação: ${outcome}`);
  deferredPrompt = null;
});

window.addEventListener("appinstalled", () => {
  installBtn.hidden = true;
  console.log("Aplicativo instalado com sucesso.");
});

updateOnlineStatus();
renderEntries();
