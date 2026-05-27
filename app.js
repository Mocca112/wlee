// =============================================
// APP LOGIC
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  initTimezoneSelect();
  startClock();
  renderGames();
  initSearch();
  initCategoryFilter();
});

// ---- CLOCK & CONVERTER ----

function initTimezoneSelect() {
  const select = document.getElementById("tz-select");
  TIMEZONES.forEach((tz, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = tz.label;
    select.appendChild(opt);
  });
  select.addEventListener("change", updateConversion);
}

function startClock() {
  updateClock();
  setInterval(updateClock, 1000);
}

function updateClock() {
  const now = new Date();

  // WIB = UTC+7
  const wibOffset = 7 * 60;
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const wibDate = new Date(utcMs + wibOffset * 60000);

  document.getElementById("wib-clock").textContent = formatTime(wibDate);
  document.getElementById("wib-date").textContent = formatDate(wibDate);

  updateConversion();
}

function updateConversion() {
  const select = document.getElementById("tz-select");
  const inputVal = document.getElementById("tz-input").value;

  const selectedIdx = select.value;
  if (selectedIdx === "") return;

  const tz = TIMEZONES[selectedIdx];
  const now = new Date();

  // Parse input if any
  let baseDate;
  if (inputVal) {
    // Try to parse HH:MM
    const match = inputVal.match(/^(\d{1,2}):(\d{2})$/);
    if (match) {
      baseDate = new Date();
      baseDate.setHours(parseInt(match[1]), parseInt(match[2]), 0, 0);
    } else {
      baseDate = now;
    }
  } else {
    baseDate = now;
  }

  // Convert from selected TZ to WIB
  const utcMs = baseDate.getTime() - baseDate.getTimezoneOffset() * 60000;
  const sourceOffset = tz.offset * 60 * 60000;
  const wibOffset = 7 * 60 * 60000;

  const sourceTime = new Date(utcMs + sourceOffset);
  const wibTime = new Date(utcMs - sourceOffset + wibOffset);

  // Also convert WIB → selected TZ
  const nowUtc = now.getTime() + now.getTimezoneOffset() * 60000;
  const wibNow = new Date(nowUtc + 7 * 60 * 60000);
  const selectedNow = new Date(nowUtc + tz.offset * 60 * 60000);

  document.getElementById("conv-source").textContent = formatTime(inputVal ? sourceTime : selectedNow);
  document.getElementById("conv-result").textContent = formatTime(inputVal ? wibTime : wibNow);
  document.getElementById("conv-label-source").textContent = `GMT+${tz.offset >= 0 ? "+" : ""}${tz.offset}`;

  // Offset info
  const diff = 7 - tz.offset;
  const diffText = diff === 0 ? "Sama dengan WIB" : `WIB ${diff > 0 ? "+" : ""}${diff} jam dari ${tz.label.split(" ")[0]}`;
  document.getElementById("conv-diff").textContent = diffText;
}

function formatTime(d) {
  return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
}

function formatDate(d) {
  return d.toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

// ---- GAMES ----

let activeCategory = "All";
let searchQuery = "";

function renderGames() {
  const container = document.getElementById("games-grid");
  container.innerHTML = "";

  const filtered = GAMES.filter((g) => {
    const matchCat = activeCategory === "All" || g.category === activeCategory;
    const matchSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) || g.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="no-results">Tidak ada game ditemukan 😢</div>`;
    return;
  }

  filtered.forEach((game, i) => {
    const card = document.createElement("div");
    card.className = "game-card";
    card.style.animationDelay = `${i * 0.07}s`;
    card.style.setProperty("--card-accent", game.color);

    card.innerHTML = `
      <div class="card-header">
        <span class="card-icon">${game.icon}</span>
        <div class="card-title-wrap">
          <h3 class="card-title">${game.name}</h3>
          <span class="card-category">${game.category}</span>
        </div>
      </div>
      <p class="card-desc">${game.description}</p>
      <div class="card-links">
        ${game.shortcuts.map((s) => `<a href="${s.url}" target="_blank" class="link-btn">${s.label}</a>`).join("")}
      </div>
    `;

    container.appendChild(card);
  });
}

function initSearch() {
  document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderGames();
  });
}

function initCategoryFilter() {
  const categories = ["All", ...new Set(GAMES.map((g) => g.category))];
  const filterWrap = document.getElementById("category-filters");

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === "All" ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGames();
    });
    filterWrap.appendChild(btn);
  });
}
