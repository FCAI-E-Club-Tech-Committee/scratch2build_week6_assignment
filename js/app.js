/**
 * Scratch2Build — Week 6 Assignment #6
 * File: js/app.js
 *
 * INSTRUCTIONS:
 * Wire `getDashboardItems()` from `./apiService.js` to the DOM with:
 * 1. Explicit Loading, Empty, Success, and Error UI states (`try / catch / finally`)
 * 2. Real-time Search (`#search-input`) and Category/Group filtering (`#category-filter`)
 * 3. Working Refresh (`#refresh-btn`) and Retry (`#retry-btn`) event listeners
 */

import { getDashboardItems } from "./apiService.js";

// DOM References
const statusPill = document.getElementById("status-pill");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const refreshBtn = document.getElementById("refresh-btn");
const retryBtn = document.getElementById("retry-btn");

const loadingStateEl = document.getElementById("loading-state");
const errorStateEl = document.getElementById("error-state");
const errorMessageEl = document.getElementById("error-message");
const emptyStateEl = document.getElementById("empty-state");
const cardsGridEl = document.getElementById("cards-grid");

// In-memory store of fetched API records
let allItems = [];

/**
 * Updates the header status badge (`IDLE`, `LOADING`, `SUCCESS`, `EMPTY`, `ERROR`).
 */
function setStatusPill(state, label = state) {
  statusPill.dataset.state = state.toLowerCase();
  statusPill.textContent = label;
}

/**
 * Renders an array of records into `#cards-grid`, or toggles `#empty-state` if empty.
 */
function renderCards(items) {
  if (!items || items.length === 0) {
    cardsGridEl.innerHTML = "";
    emptyStateEl.classList.remove("hidden");
    setStatusPill("EMPTY", "0 MATCHES");
    return;
  }

  emptyStateEl.classList.add("hidden");
  setStatusPill("SUCCESS", `SHOWING ${items.length} ITEMS`);

  cardsGridEl.innerHTML = items
    .map(
      (item) => `
      <article class="data-card">
        <div>
          <div class="card-meta">
            <span>Record #${item.id}</span>
            <span class="card-badge">Group ${item.userId ?? "General"}</span>
          </div>
          <h2>${item.title}</h2>
        </div>
        <p>${item.body}</p>
      </article>
    `
    )
    .join("");
}

/**
 * TODO (Part A): Fetch dashboard data asynchronously with full error boundaries.
 */
export async function loadDashboardData() {
  loadingStateEl.classList.remove("hidden");
  errorStateEl.classList.add("hidden");
  emptyStateEl.classList.add("hidden");
  cardsGridEl.innerHTML = "";
  setStatusPill("LOADING");

  try {
    allItems = await getDashboardItems();
    applyFilters();
  } catch (error) {
    console.error("Dashboard API Error:", error);
    errorMessageEl.textContent = error.message || "Unable to load external API data.";
    errorStateEl.classList.remove("hidden");
    setStatusPill("ERROR");
  } finally {
    loadingStateEl.classList.add("hidden");
  }
}

/**
 * TODO (Part B): Filter `allItems` using `searchInput.value` and `categoryFilter.value`,
 * then pass the filtered array to `renderCards()`.
 */
export function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedGroup = categoryFilter.value;

  const filteredItems = allItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.body.toLowerCase().includes(query);

    const matchesCategory =
      selectedGroup === "all" || String(item.userId) === selectedGroup;

    return matchesSearch && matchesCategory;
  });

  renderCards(filteredItems);
}

// Event Listeners
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
refreshBtn.addEventListener("click", loadDashboardData);
retryBtn.addEventListener("click", loadDashboardData);

// Initial load on page open
loadDashboardData();