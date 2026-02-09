import { apiClient } from './client';

export const searchBooks = async ({ title, author, subject, page = 1, limit = 10 }) => {
    const params = new URLSearchParams();
    if (title) params.append('title', title);
    if (author) params.append('author', author);
    if (subject) params.append('subject', subject);
    params.append('page', page);
    params.append('limit', limit);

    const response = await apiClient.get(`/search.json?${params.toString()}`);
    return response.data;
};

export const getBookDetails = async (id) => {
    // id should be like "OL123W"
    const response = await apiClient.get(`/works/${id}.json`);
    return response.data;
};

export const getBooksBySubject = async (subject, limit = 12) => {
    const response = await apiClient.get(`/subjects/${subject}.json?limit=${limit}`);
    return response.data;
};
