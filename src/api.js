import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchTrendingMovies = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/trending/movie/day`, {
      params: { api_key: API_KEY },
    });
    return res.data.results;
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const fetchNewReleases = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/movie/now_playing`, {
      params: { api_key: API_KEY, language: "en-US", page: 1 },
    });
    return res.data.results;
  } catch (e) {
    console.error("Failed to fetch new releases:", e);
    return [];
  }
};

export const searchMovies = async (query) => {
  try {
    const res = await axios.get(`${BASE_URL}/search/movie`, {
      params: { api_key: API_KEY, query },
    });
    return res.data.results;
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const fetchMovieDetails = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/movie/${id}`, {
      params: { api_key: API_KEY },
    });
    return res.data;
  } catch (e) {
    console.error(e);
    return null;
  }
};

export const fetchMovieCredits = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/movie/${id}/credits`, {
      params: { api_key: API_KEY },
    });
    return res.data;
  } catch (e) {
    console.error(e);
    return null;
  }
};
