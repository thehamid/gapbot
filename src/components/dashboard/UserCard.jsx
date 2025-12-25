import Link from 'next/link';
import { prisma } from "@/utils/prisma-client"

// این کامپوننت async است چون مستقیماً داده می‌گیرد (RSC)
export default async function UserCard() {
  // این کوئری روی سرور اجرا می‌شود
  const userCount = await prisma.user.count();

  return (
    <Link href="/dashboard/users" className="block p-6 bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <h2 className="text-2xl font-bold text-gray-800">تعداد کاربران</h2>
      <p className="text-4xl font-extrabold text-blue-600 mt-2">{userCount}</p>
      <p className="text-gray-500 mt-1">مشاهده جزئیات</p>
    </Link>
  );
}