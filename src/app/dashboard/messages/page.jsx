// app/messages/page.js
import {prisma} from '@/utils/prisma-client';
import Link from 'next/link';

export default async function MessagesPage() {
  const messages = await prisma.messages.findMany({
    include: {
      conversation: {
        include: {
          user: true, // برای نمایش نام کاربر مرتبط با پیام
        },
      },
    },
    orderBy: { created: 'desc' },
  });

  return (
    <main className="p-8 min-h-screen">
     <div className="text-3xl font-bold mb-6">
        <Link className="text-gray-500" href="/dashboard">داشبورد</Link>
        <span className="text-gray-400"> / </span>
        <span className="text-gray-700">لیست پیام‌ها</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-3 px-6 text-right">کاربر</th>
              <th className="py-3 px-6 text-right">فرستنده</th>
              <th className="py-3 px-6 text-right">محتوا</th>
              <th className="py-3 px-6 text-right">تاریخ و ساعت</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message,index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="py-4 px-6">{message.conversation.user.name}</td>
                <td className="py-4 px-6">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${message.sender === 'USER' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                    {message.sender === 'USER' ? 'کاربر' : 'بات'}
                  </span>
                </td>
                <td className="py-4 px-6 max-w-xs truncate">{message.content}</td>
                <td className="py-4 px-6">{new Date(message.created).toLocaleString('fa-IR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}