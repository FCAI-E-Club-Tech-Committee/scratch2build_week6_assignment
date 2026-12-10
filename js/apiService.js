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
  try{
     const response= await fetch(url, {
  ...options,  headers: {  Accept: "application/json",  ...options.headers  },
});
 // TODO (Step 2): Check if (!response.ok) -> throw new Error(`HTTP Error ${response.status}: ${response.statusText || "Request failed"}`)
 if(!response.ok){
  throw new Error(`HTTP Error ${response.status}: ${response.statusText || "Request failed"}`);
 }
  // TODO (Step 3): Return await response.json()
  return await response.json();
  }
 catch(error){
    console.log(error);
    throw error ;
 } 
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
  const rawData = await fetchJson(DEFAULT_API_URL);
  const items = Array.isArray(rawData) ? rawData : [];

  return items.map((item, index) => {
    const rawId = item?.id ?? index + 1;
    const rawUserId = item?.userId ?? 0;

    if (typeof rawId !== "string" && typeof rawId !== "number") {
      throw new Error("Invalid id: must be a string or number");
    }
    if (typeof rawUserId !== "string" && typeof rawUserId !== "number") {
      throw new Error("Invalid userId: must be a string or number");
    }

    const title = typeof item?.title === "string" ? item.title.trim() : "";
    const body = typeof item?.body === "string" ? item.body.trim() : "";

    if (!title) {
      throw new Error("Invalid title: must be a non-empty string");
    }

    return {
      id: typeof rawId === "string" ? rawId.trim() : rawId,
      userId: typeof rawUserId === "string" ? rawUserId.trim() : rawUserId,
      title,
      body,
    };
  });
}
