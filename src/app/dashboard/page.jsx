import { Suspense } from 'react';
import UserCard from '@/components/dashboard/UserCard';
import MessageCard from '@/components/dashboard/MessageCard';
import CardSkeleton from '@/components/dashboard/CardSkeleton';

export default function DashboardPage() {
  return (
    <main className="p-8 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-50 mb-8">داشبورد</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* بخش اول: مستقل و با قابلیت هیدراتاسیون جداگانه */}
        <Suspense fallback={<CardSkeleton />}>
          <UserCard />
        </Suspense>

        {/* بخش دوم: مستقل و با قابلیت هیدراتاسیون جداگانه */}
        <Suspense fallback={<CardSkeleton />}>
          <MessageCard />
        </Suspense>
      </div>
    </main>
  );
}