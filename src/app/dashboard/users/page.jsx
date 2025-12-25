// app/users/page.js
import {prisma} from '@/utils/prisma-client'; // مسیر را به مسیر پروژه خود تغییر دهید
import { revalidatePath } from 'next/cache';
import Link from 'next/link';
import DeleteButton from '@/components/dashboard/DeleteButton'; // <-- ۱. کامپوننت جدید را وارد کنید

// Server Action برای حذف کاربر (بدون تغییر باقی می‌ماند)
async function deleteUser(userId) {
  'use server';
  await prisma.user.delete({
    where: { id: parseInt(userId) }, // مطمئن شوید که userId به عدد تبدیل شده است
  });
  revalidatePath('/users');
}

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { created: 'desc' },
  });

  return (
    <main className="p-8 min-h-screen">
      <div className="text-3xl font-bold mb-6">
        <Link className="text-gray-500" href="/dashboard">داشبورد</Link>
        <span className="text-gray-400"> / </span>
        <span className="text-gray-700">لیست کاربران</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-3 px-6 text-right">نام</th>
              <th className="py-3 px-6 text-right">نام کاربری</th>
              <th className="py-3 px-6 text-right">ایمیل</th>
              <th className="py-3 px-6 text-right">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="py-4 px-6">{user.name}</td>
                <td className="py-4 px-6">{user.username}</td>
                <td className="py-4 px-6">{user.email}</td>
                <td className="py-4 px-6 flex ">
                  <Link href={`/dashboard/users/${user.id}/edit`} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 ml-2">
                    ویرایش
                  </Link>
                  
                  {/* ۲. به جای فرم و دکمه قبلی، از کامپوننت جدید استفاده کنید */}
                  <DeleteButton 
                    deleteUserAction={deleteUser} 
                    userId={user.id} 
                  />

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}