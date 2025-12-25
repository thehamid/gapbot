// app/docs/layout.js
import { getSidebarData } from '@/lib/docs';
import Sidebar from '@/components/Sidebar';

export const metadata = {
  title: 'مستندات دیپ سیک',
  description: 'مستندات رسمی برای استفاده از API دیپ سیک 1.5B',
};

export default function DocsLayout({ children }) {
  const sidebarData = getSidebarData();

  return (
    <div className="flex min-h-screen bg-white dark:bg-zinc-900 text-gray-900 dark:text-gray-100">
      <Sidebar sidebarData={sidebarData} />
      <main className="flex-1 p-8 lg:pl-72">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}