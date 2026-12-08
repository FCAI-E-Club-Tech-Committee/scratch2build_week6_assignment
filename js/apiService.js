/**
 * Scratch2Build — Week 6 Assignment #6
 * File: js/apiService.js
 *
 * INSTRUCTIONS:
 * Implement modular, fault-tolerant REST API fetching functions using
 * async/await, fetch(), and explicit HTTP status guards (!response.ok).
 */

const DEFAULT_API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=24";

/**
 * 1. Core HTTP JSON helper.
 * - Dispatches `await fetch(url, options)` with `Accept: "application/json"` header.
 * - CRITICAL GUARD: `fetch()` does NOT reject on HTTP 404 or 500 responses!
 *   You MUST check `if (!response.ok)` and throw an Error containing `response.status`.
 * - Parses and returns `await response.json()`.
 *
 * @param {string} url
 * @param {RequestInit} [options={}]
 * @returns {Promise<any>}
 */
export async function fetchJson(url, options = {}) {
  // TODO (Step 1): Execute fetch(url, { ...options, headers: { Accept: "application/json", ...options.headers } })
  const mergedOptions = {
    ...options,
    headers: {
      Accept: "application/json",
      ...options.headers,
    },
  };

  // TODO (Step 2): Check if (!response.ok) -> throw new Error(`HTTP Error ${response.status}: ${response.statusText || "Request failed"}`)
  const response = await fetch(url, mergedOptions);

  if (!response.ok) {
    throw new Error(
      `HTTP Error ${response.status}: ${response.statusText || "Request failed"}`
    );
  }
  // TODO (Step 3): Return await response.json()
  return await response.json();
}

/**
 * 2. Retrieves dashboard records from the configured public REST API.
 * - Calls `fetchJson(DEFAULT_API_URL)` (or your chosen CORS-friendly public API).
 * - Ensures an Array of normalized item objects is returned.
 *
 * @returns {Promise<Array<{ id: number|string, userId: number|string, title: string, body: string }>>}
 */
export async function getDashboardItems() {
  // TODO (Step 4): Fetch and return items using fetchJson(DEFAULT_API_URL)
  const data = await fetchJson(DEFAULT_API_URL);

  if (!Array.isArray(data)) {
    throw new Error("Unexpected API response format: expected an array.");
  }

  return data.map(function normalizeItem(item, index) {
    return {
      id: item.id ?? index + 1,
      userId: item.userId ?? "General",
      title: item.title ?? "Untitled Record",
      body: item.body ?? "",
    };
  });
  
}
