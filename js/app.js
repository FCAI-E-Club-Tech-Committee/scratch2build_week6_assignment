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
 * Populates `#category-filter` options dynamically from fetched items while preserving selection.
 */
function populateCategories(items) {
  if (!categoryFilter) return;

  const categories = [
    ...new Set(
      items
        .map((item) => item.category)
        .filter((cat) => typeof cat === "string" && cat.trim().length > 0)
    ),
  ];

  const previousValue = categoryFilter.value || "all";
  categoryFilter.innerHTML =
    `<option value="all">All Categories</option>` +
    categories
      .map((cat) => `<option value="${cat}">${cat}</option>`)
      .join("");

  if (categories.includes(previousValue)) {
    categoryFilter.value = previousValue;
  } else {
    categoryFilter.value = "all";
  }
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
        ${
          item.thumbnail
            ? `<img src="${item.thumbnail}" alt="${item.title}" class="card-img" />`
            : ""
        }
        <div>
          <div class="card-meta">
            <span>$${item.price} • ★ ${item.rating}</span>
            <span class="card-badge">${item.category ?? "General"}</span>
          </div>
          <h2>${item.title}</h2>
        </div>
        <p>${item.description ?? ""}</p>
      </article>
    `
    )
    .join("");
}

/**
 * TODO (Part A): Fetch dashboard data asynchronously with full error boundaries.
 * 1. Show `loadingStateEl`, hide `errorStateEl` and `emptyStateEl`, clear `cardsGridEl`,
 *    and set status pill to `"LOADING"`.
 * 2. Inside `try`:
 *    - Call `allItems = await getDashboardItems();`
 *    - Call `applyFilters();` so active search/filter inputs are respected.
 * 3. Inside `catch (error)`:
 *    - Set `errorMessageEl.textContent = error.message;`
 *    - Show `errorStateEl` and set status pill to `"ERROR"`.
 * 4. Inside `finally`:
 *    - Hide `loadingStateEl` so the spinner always stops even if an error occurred.
 */
export async function loadDashboardData() {
  // Write your try / catch / finally implementation here
  loadingStateEl.classList.remove("hidden");
  errorStateEl.classList.add("hidden");
  emptyStateEl.classList.add("hidden");
  cardsGridEl.innerHTML = "";
  setStatusPill("LOADING");

  try {
    allItems = await getDashboardItems();
    populateCategories(allItems);
    applyFilters();
  } catch (error) {
    errorMessageEl.textContent = error.message;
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
  // Write your search + category filter logic here
  const searchTerm = searchInput.value.trim().toLowerCase();
  const categoryValue = categoryFilter.value;

  const filteredItems = allItems.filter((item) => {
    const title = (item.title ?? "").toLowerCase();
    const description = (item.description ?? "").toLowerCase();
    const category = item.category ?? "";

    const matchesSearch =
      !searchTerm ||
      title.includes(searchTerm) ||
      description.includes(searchTerm) ||
      category.toLowerCase().includes(searchTerm);

    const matchesCategory =
      categoryValue === "all" || category === categoryValue;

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