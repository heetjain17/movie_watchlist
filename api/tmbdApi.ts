import axios from "axios";
import { Movie, MovieDetails, PaginatedResponse } from "./tmbdTypes";
const TMBD_API_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.EXPO_PUBLIC_TMBD_API_KEY;
const READ_ACCESS_TOKEN = process.env.EXPO_PUBLIC_TMBD_API_READ_ACESS_TOKEN;

if (!API_KEY && !READ_ACCESS_TOKEN) {
  console.warn("Error loading enviroment variables");
}

const apiClient = axios.create({
  baseURL: TMBD_API_URL,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${READ_ACCESS_TOKEN}`,
  },
});

export const getTrendingMovies = async (
  timeWindow: "day" | "week" = "week",
  page = 1
): Promise<PaginatedResponse<Movie>> => {
  try {
    const res = await apiClient.get<PaginatedResponse<Movie>>(
      `/trending/movie/${timeWindow}`,
      {
        params: {
          page: page,
          language: "en-US",
        },
      }
    );

    return res.data;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    throw error;
  }
};

export const getMovieDetails = async (
  movie_id: number
): Promise<MovieDetails> => {
  try {
    const res = await apiClient.get<MovieDetails>(`/movie/${movie_id}`, {
      params: {
        language: "en-US",
      },
    });

    return res.data;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    throw error;
  }
};

export const searchMovies = async (
  query: string,
  page: number = 1
): Promise<PaginatedResponse<Movie>> => {
  try {
    const res = await apiClient.get<PaginatedResponse<Movie>>(`/search/movie`, {
      params: {
        query: query,
        language: "en-US",
        page: page,
      },
    });

    return res.data;
  } catch (error) {
    console.error("Error searxhing for movies:", error);
    throw error;
  }
};

export const fetchMoviesByIds = async (movieIds: number[]) => {
  if (movieIds.length === 0) return [];

  const moviePromises = movieIds.map((id) => getMovieDetails(id));
  const movies = await Promise.all(moviePromises);

  return movies;
};
