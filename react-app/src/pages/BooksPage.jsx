import React from 'react';
import { useBookSearch } from '../hooks/useBookSearch';
import SearchFilters from '../components/SearchFilters';
import BookCard from '../components/BookCard';
import { BookCardSkeleton } from '../components/LoadingSkeleton';
import Pagination from '../components/Pagination';
import ErrorBoundary from '../components/ErrorBoundary';

const BooksPage = () => {
    const {
        books,
        loading,
        error,
        totalFound,
        filters,
        updateFilters,
        setPage,
        clearFilters
    } = useBookSearch();

    const handleSearch = (newFilters) => {
        updateFilters(newFilters);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Find Your Next Read</h2>
                <p className="text-gray-600">Search millions of books from the Open Library.</p>
            </div>

            <ErrorBoundary>
                <SearchFilters
                    filters={filters}
                    onSearch={handleSearch}
                    onClear={clearFilters}
                />
            </ErrorBoundary>

            <div className="min-h-[400px]">
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <BookCardSkeleton key={i} />
                        ))}
                    </div>
                ) : error ? (
                    <div className="text-center p-8 bg-red-50 rounded-lg text-red-700">
                        Error fetching books: {error.message}
                    </div>
                ) : books.length > 0 ? (
                    <>
                        <p className="mb-4 text-sm text-gray-500 font-medium">
                            Found {totalFound} results
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {books.map((book) => (
                                <BookCard key={book.key} book={book} />
                            ))}
                        </div>

                        <Pagination
                            currentPage={filters.page || 1}
                            totalItems={totalFound}
                            itemsPerPage={10} // From api default
                            onPageChange={handlePageChange}
                        />
                    </>
                ) : (
                    <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-gray-100 shadow-sm">
                        {filters.title || filters.author || filters.subject ? (
                            <p>No books found matching your criteria.</p>
                        ) : (
                            <p>Enter a search term to get started.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BooksPage;
