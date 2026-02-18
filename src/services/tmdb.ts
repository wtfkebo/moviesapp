import axios from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_TMDB_BASE_URL,
    params: {
        api_key: process.env.NEXT_PUBLIC_TMDB_API_KEY,
    },
});

export const fetchTrending = async () => {
    const { data } = await api.get('/trending/all/week?language=en-US');
    return data.results;
};

export const fetchNetflixOriginals = async () => {
    const { data } = await api.get('/discover/tv?with_networks=213');
    return data.results;
};

export const fetchTopRated = async () => {
    const { data } = await api.get('/movie/top_rated?language=en-US');
    return data.results;
};

export const fetchActionMovies = async () => {
    const { data } = await api.get('/discover/movie?with_genres=28');
    return data.results;
};

export const fetchComedyMovies = async () => {
    const { data } = await api.get('/discover/movie?with_genres=35');
    return data.results;
};

export const fetchHorrorMovies = async () => {
    const { data } = await api.get('/discover/movie?with_genres=27');
    return data.results;
};

export const fetchRomanceMovies = async () => {
    const { data } = await api.get('/discover/movie?with_genres=10749');
    return data.results;
};

export const fetchDocumentaries = async () => {
    const { data } = await api.get('/discover/movie?with_genres=99');
    return data.results;
};

export const fetchMovieDetails = async (id: number, type: 'movie' | 'tv' = 'movie') => {
    const { data } = await api.get(`/${type}/${id}?append_to_response=videos,credits,similar`);
    return data;
};

export const searchMovies = async (query: string, page: number = 1) => {
    const { data } = await api.get(`/search/multi?query=${query}&page=${page}`);
    return data.results;
};

export default api;
