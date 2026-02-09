import React, { useState } from 'react';
import { getBooksBySubject } from '../api/endpoints';
import BookCard from '../components/BookCard';
import { BookCardSkeleton } from '../components/LoadingSkeleton';
import ErrorBoundary from '../components/ErrorBoundary';

const SUBJECTS_LIST = [
    { name: "Fiction", id: "fiction" },
    { name: "Science", id: "science" },
    { name: "History", id: "history" },
    { name: "Biography", id: "biography" },
    { name: "Fantasy", id: "fantasy" },
    { name: "Mystery", id: "mystery" },
];

const SubjectsPage = () => {
    const [activeSubject, setActiveSubject] = useState(SUBJECTS_LIST[0].id);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch books when active subject changes
    React.useEffect(() => {
        const fetchSubjectBooks = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await getBooksBySubject(activeSubject);
                setBooks(data.works || []);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchSubjectBooks();
    }, [activeSubject]);

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Browse by Subject</h1>

            <div className="flex flex-wrap gap-2 mb-8">
                {SUBJECTS_LIST.map((subject) => (
                    <button
                        key={subject.id}
                        onClick={() => setActiveSubject(subject.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeSubject === subject.id
                                ? 'bg-indigo-600 text-white shadow-md'
                                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                            }`}
                    >
                        {subject.name}
                    </button>
                ))}
            </div>

            <ErrorBoundary>
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <BookCardSkeleton key={i} />
                        ))}
                    </div>
                ) : error ? (
                    <div className="p-8 text-center text-red-600 bg-red-50 rounded-lg">
                        Error loading subjects: {error.message}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {books.map((work) => (
                            <BookCard
                                key={work.key}
                                book={{
                                    ...work,
                                    // Adapter: different API responses have different keys
                                    // Subject API returns 'cover_id' instead of 'cover_i' usually, or check documentation.
                                    // Actually subject API returns `cover_id`.
                                    cover_i: work.cover_id,
                                    // Authors are objects in subject API: authors: [{name: "..."}]
                                    author_name: work.authors?.map(a => a.name)
                                }}
                            />
                        ))}
                    </div>
                )}
            </ErrorBoundary>
        </div>
    );
};

export default SubjectsPage;
