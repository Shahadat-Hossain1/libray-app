import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Book as BookIcon } from 'lucide-react';

const BookCard = ({ book }) => {
    const location = useLocation();
    const coverUrl = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null;

    // Extract work ID (e.g. /works/OL123W -> OL123W)
    const workId = book.key ? book.key.split('/').pop() : null;

    if (!workId) return null;

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 overflow-hidden flex flex-col h-full group">
            <div className="relative h-48 bg-gray-50 overflow-hidden flex items-center justify-center">
                {coverUrl ? (
                    <img
                        src={coverUrl}
                        alt={`Cover of ${book.title}`}
                        className="h-full w-auto object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="text-gray-300 flex flex-col items-center">
                        <BookIcon size={48} />
                        <span className="text-xs mt-2">No Cover</span>
                    </div>
                )}
            </div>

            <div className="p-4 flex flex-col flex-1">
                <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 mb-1" title={book.title}>
                    {book.title}
                </h3>
                <p className="text-sm text-gray-600 mb-2 line-clamp-1">
                    {book.author_name?.join(', ') || 'Unknown Author'}
                </p>

                <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500">
                    <span>{book.first_publish_year || 'N/A'}</span>
                    {book.edition_count ? <span>{book.edition_count} editions</span> : null}
                </div>

                <Link
                    to={`/book/${workId}`}
                    state={{ from: location }} // Pass location state for "Back" button
                    className="mt-4 block w-full py-2 bg-indigo-50 text-indigo-600 text-center rounded-lg font-medium hover:bg-indigo-100 transition-colors text-sm"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default BookCard;
