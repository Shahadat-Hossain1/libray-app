import { useState, useEffect, useCallback } from 'react';
import { searchBooks } from '../api/endpoints';
import { useUrlState } from './useUrlState';

export function useBookSearch() {
    const [filters, setFilters] = useUrlState({
        title: '',
        author: '',
        subject: '',
        page: '1',
    });

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [totalFound, setTotalFound] = useState(0);

    const fetchBooks = useCallback(async () => {
        // Only search if there's at least one query param active
        if (!filters.title && !filters.author && !filters.subject) {
            if (books.length > 0) setBooks([]);
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const data = await searchBooks({
                title: filters.title,
                author: filters.author,
                subject: filters.subject, // Pass subject
                page: filters.page,
            });
            setBooks(data.docs || []);
            setTotalFound(data.numFound || 0);
        } catch (err) {
            setError(err);
            setBooks([]);
        } finally {
            setLoading(false);
        }
    }, [filters.title, filters.author, filters.subject, filters.page]);

    useEffect(() => {
        fetchBooks();
    }, [fetchBooks]);

    const updateFilters = (newFilters) => {
        setFilters({ ...newFilters, page: '1' }); // Reset to page 1 on new filter
    };

    const setPage = (page) => {
        setFilters({ page: String(page) });
    };

    const clearFilters = () => {
        setFilters({ title: '', author: '', subject: '', page: '1' });
    };

    return {
        books,
        loading,
        error,
        totalFound,
        filters,
        updateFilters,
        setPage,
        clearFilters,
    };
}
