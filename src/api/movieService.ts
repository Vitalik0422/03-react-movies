import axios from 'axios';
import type { Movie } from '../types/movie';
axios.defaults.baseURL = 'https://api.themoviedb.org/3/';
axios.defaults.headers.Authorization = `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`;

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const response = await axios.get(`search/movie`, {
    params: {
      query: query,
      include_adult: false,
      language: 'en-US',
    },
  });
  return response.data.results;
};

export const fetchMoviesById = async (id: number): Promise<Movie> => {
  const response = await axios.get(`movie/${id}`, {
    params: {
      language: 'en-US',
    },
  });

  return response.data;
};
