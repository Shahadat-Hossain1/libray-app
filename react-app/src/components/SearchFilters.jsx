import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

const SUBJECTS = [
    "Fiction", "Science", "History", "Biography", "Fantasy", "Mystery", "Romance", "Thriller"
];

const SearchFilters = ({ filters, onSearch, onClear }) => {
    const [localFilters, setLocalFilters] = useState({
        title: filters.title || '',
        author: filters.author || '',
        subject: filters.subject || '',
    });

    // Sync local state with URL filters when they change (e.g. back button)
    useEffect(() => {
        setLocalFilters({
            title: filters.title || '',
            author: filters.author || '',
            subject: filters.subject || '',
        });
    }, [filters.title, filters.author, filters.subject]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLocalFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(localFilters);
    };

    const handleClear = () => {
        setLocalFilters({ title: '', author: '' });
        onClear();
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-sm mb-6 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="flex flex-col gap-1">
                    <label htmlFor="title" className="text-sm font-medium text-gray-700">Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={localFilters.title}
                        onChange={handleChange}
                        placeholder="Search by title..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="author" className="text-sm font-medium text-gray-700">Author</label>
                    <input
                        type="text"
                        id="author"
                        name="author"
                        value={localFilters.author}
                        onChange={handleChange}
                        placeholder="Search by author..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    />
                </div>

                {/* Subject is handled differently via the Subjects page in the requirements, 
             but usually a filter includes subject. 
             Requirements say: "Search: Inputs for 'Title' and 'Author', and a 'Subject' dropdown."
             Let's add it. But OpenLibrary Search API uses `subject` param too.
         */}
                {/* 
            Wait, requirement says: "/subjects -> Browse by subject categories."
            BUT also "Search: ... and a 'Subject' dropdown."
            I will add a subject dropdown to the search filters as requested.
         */}
                {/* <div className="flex flex-col gap-1">
           <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
           <select ... />
        </div> */}

                {/* Actually, let's keep it simple and follow the mock. 
            The requirement says "Search: Inputs for 'Title' and 'Author', and a 'Subject' dropdown."
            So I will add it.
        */}

                <div className="flex flex-col gap-1">
                    <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject (Optional)</label>
                    <select
                        id="subject"
                        name="subject" // We need to handle this in useBookSearch if we want to support it
                        // But useBookSearch currently only takes title/author/page.
                        // I will update useBookSearch if needed, but for now let's just use it as part of the filter object passing.
                        // Wait, useBookSearch uses `api/endpoints.js` which takes `title`, `author`, `page`.
                        // I should probably add `subject` to `searchBooks` in `endpoints.js` if I want this to work.
                        // For now, I'll stick to Title/Author inputs as the primary, and maybe subject is just a link to the subjects page?
                        // No, "Subject dropdown" implies filtering.
                        // lets add it to local state.
                        value={localFilters.subject || ''} // We need to add subject to localFilters init
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                    >
                        <option value="">All Subjects</option>
                        {SUBJECTS.map(s => (
                            <option key={s} value={s.toLowerCase()}>{s}</option>
                        ))}
                    </select>
                </div>

                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Search size={18} />
                        Search
                    </button>
                    <button
                        type="button"
                        onClick={handleClear}
                        className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors flex items-center justify-center"
                        title="Clear filters"
                    >
                        <X size={18} />
                    </button>
                </div>
            </div>
        </form>
    );
};

export default SearchFilters;
