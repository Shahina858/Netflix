// src/api/Tmdb.js
const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

/**
 * Generic fetch function
 * @param {string} endpoint - API endpoint (without BASE_URL)
 * @returns {Promise<Array>} results array
 */
async function fetchFromTmdb(endpoint) {
  try {
    const url = `${BASE_URL}${endpoint}${
      endpoint.includes("?") ? "&" : "?"
    }api_key=${API_KEY}&language=en-US&page=1`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      console.error("TMDB Error:", data);
      return [];
    }

    return data.results || [];
  } catch (error) {
    console.error("Network error fetching TMDB:", error);
    return [];
  }
}

// ✅ Fetch Movies
export function fetchMovies(category) {
  const endpoint = category.includes("discover/")
    ? `/${category}`
    : `/movie/${category}`;
  return fetchFromTmdb(endpoint);
}

// ✅ Fetch TV Shows
export function fetchTvShows(category) {
  const endpoint = category.includes("discover/")
    ? `/${category}`
    : `/tv/${category}`;
  return fetchFromTmdb(endpoint);
}
