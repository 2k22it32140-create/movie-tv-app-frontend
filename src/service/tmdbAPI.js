import axios from "axios";

// Apna TMDB API key yahan daalo
const API_KEY = "d2b99af430b819988b8a47d3aef11e9d";
const BASE_URL = "https://api.themoviedb.org/3";

// Ek axios instance create karte hain
const tmdbAPI = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

// Trending movies fetch karne ka function
export const getMovies = async () => {
  try {
    const response = await tmdbAPI.get("/trending/movie/week");
    return response.data.results; // sirf movies array return karenge
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};

export default tmdbAPI;
