/**
 * Scratch2Build — Week 6 Assignment #6
 * File: js/apiService.js
 *
 * INSTRUCTIONS:
 * Implement modular, fault-tolerant REST API fetching functions using
 * async/await, fetch(), and explicit HTTP status guards (!response.ok).
 */

const WEATHER_API_URL ="https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.23&hourly=temperature_2m,weather_code&timezone=auto&forecast_days=2";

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

  // TODO (Step 1): Execute fetch(url, { ...options, headers: { Accept: "application/json", ...options.headers } })

export async function fetchJson(url, options = {}) {
  const response = await fetch(url, { ...options,
    headers: { Accept: "application/json", ...options.headers },
  });

      // TODO (Step 2): Check if (!response.ok) -> throw new Error(`HTTP Error ${response.status}: ${response.statusText || "Request failed"}`)
    if(!response.ok) {
      throw new Error(`HTTP Error ${response.status}: ${response.statusText || "Request failed"}`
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

//Converts Open-Meteo weather codes into readable descriptions.

  function getWeatherDescription(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Fog";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain showers";
  if (code <= 86) return "Snow showers";
  return "Thunderstorm";
}

  // TODO (Step 4): Fetch and return items using fetchJson(DEFAULT_API_URL)
export async function getDashboardItems() {
  const data = await fetchJson(WEATHER_API_URL);

  if (
    !data.hourly ||
    !Array.isArray(data.hourly.time) ||
    !Array.isArray(data.hourly.temperature_2m) ||
    !Array.isArray(data.hourly.weather_code)
  ) {
    throw new Error("Invalid API response: hourly weather data was not found.");
  }


  // return 
  return data.hourly.time.map((time, index) => ({
  id: index + 1,
  userId: Math.floor(index / 10) + 1,
  title: time.replace("T", " "),
  body: `${data.hourly.temperature_2m[index]}°C · ${getWeatherDescription(
    data.hourly.weather_code[index]
  )}`,
}));
}

