import React from 'react';

export const BookCardSkeleton = () => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 animate-pulse flex flex-col h-full">
            <div className="h-48 bg-gray-200 rounded-md mb-4 w-full"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="mt-auto h-8 bg-gray-200 rounded w-full"></div>
        </div>
    );
};

export const DetailSkeleton = () => {
    return (
        <div className="animate-pulse max-w-4xl mx-auto">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/3 h-96 bg-gray-200 rounded-lg shadow-md"></div>
                <div className="flex-1 space-y-4">
                    <div className="h-10 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
            </div>
        </div>
    );
};
