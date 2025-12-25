import Link from 'next/link';
import { prisma } from "@/utils/prisma-client"

export default async function MessageCard() {
  const messageCount = await prisma.messages.count();

  return (
    <Link href="/dashboard/messages" className="block p-6 bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg duration-300">
      <h2 className="text-2xl font-bold text-gray-800">تعداد پیام‌ها</h2>
      <p className="text-4xl font-extrabold text-green-600 mt-2">{messageCount}</p>
      <p className="text-gray-500 mt-1">مشاهده جزئیات</p>
    </Link>
  );
}