import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { BookOpen, Library } from 'lucide-react';

const Layout = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-indigo-600">
                        <Library size={28} />
                        <h1 className="text-xl font-bold tracking-tight text-gray-900">Library Manager</h1>
                    </div>

                    <nav className="flex gap-6">
                        <NavLink
                            to="/books"
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors hover:text-indigo-600 ${isActive ? "text-indigo-600" : "text-gray-500"
                                }`
                            }
                        >
                            Books
                        </NavLink>
                        <NavLink
                            to="/subjects"
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors hover:text-indigo-600 ${isActive ? "text-indigo-600" : "text-gray-500"
                                }`
                            }
                        >
                            Subjects
                        </NavLink>
                    </nav>
                </div>
            </header>

            <main className="flex-1 container mx-auto px-4 py-8">
                <Outlet />
            </main>

            <footer className="bg-gray-100 py-6 mt-auto">
                <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
                    Built with React, Vite & Tailwind CSS. Powered by Open Library API.
                </div>
            </footer>
        </div>
    );
};

export default Layout;
