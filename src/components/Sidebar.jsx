// components/Sidebar.js
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Sidebar({ sidebarData }) {
  const pathname = usePathname();
  const [openCategories, setOpenCategories] = useState(new Set());

  const toggleCategory = (category) => {
    const newOpenCategories = new Set(openCategories);
    if (newOpenCategories.has(category)) {
      newOpenCategories.delete(category);
    } else {
      newOpenCategories.add(category);
    }
    setOpenCategories(newOpenCategories);
  };

  return (
    <aside className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full lg:translate-x-0 border-r border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800">
      <div className="h-full px-6 py-8 overflow-y-auto">
        <Link href="/docs/getting-started/introduction" className="text-2xl font-bold text-gray-800 dark:text-white">
          مستندات
        </Link>
        <ul className="mt-8 space-y-4 font-medium">
          {sidebarData.map((category) => (
            <li key={category.title}>
              <button
                type="button"
                className={`flex items-center w-full p-2 text-gray-900 dark:text-white rounded-lg transition duration-75 ${openCategories.has(category.title) ? 'bg-gray-100 dark:bg-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                onClick={() => toggleCategory(category.title)}
              >
                <span className="flex-1 text-right">{category.title}</span>
                <svg className={`w-3 h-3 transition-transform ${openCategories.has(category.title) ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              {openCategories.has(category.title) && (
                <ul className="py-2 space-y-1">
                  {category.items.map((item) => {
                    const isActive = pathname === `/docs/${item.slug}`;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/docs/${item.slug}`}
                          className={`flex items-center p-2 pr-8 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 group ${isActive ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' : ''}`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}