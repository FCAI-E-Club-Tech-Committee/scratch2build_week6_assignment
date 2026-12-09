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
  const response = await fetch(url, {
    ...options,
    headers: { Accept: "application/json", ...options.headers },
  });
 
  if (!response.ok) {
    throw new Error(`HTTP Error ${response.status}: ${response.statusText || "Request failed"}`);
  }
 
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
  const data = await fetchJson(DEFAULT_API_URL);
 
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response from the server.");
  }
 
  return data.map((post) => ({
    id: post.id,
    userId: post.userId,
    title: post.title,
    body: post.body,
  }));
}