'use client';

export default function CardSkeleton() {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-200 animate-pulse">
      <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
      <div className="h-10 bg-gray-300 rounded w-1/4 mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-1/2"></div>
    </div>
  );
}