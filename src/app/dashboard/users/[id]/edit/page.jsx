// app/users/[id]/edit/page.js
import { notFound, redirect } from 'next/navigation';
import {prisma} from '@/utils/prisma-client';
import Link from 'next/link';

// Server Action برای به‌روزرسانی کاربر
async function updateUser(formData) {
  'use server';
   const userId = formData.get('userId');
  const name = formData.get('name');
  const username = formData.get('username');
  const email = formData.get('email');

  await prisma.user.update({
    where: { id: parseInt(userId) },
    data: { name, username, email },
  });

  redirect('/dashboard/users');
}

export default async function EditUserPage({ params }) {
  const user = await prisma.user.findUnique({ where: { id: parseInt(params.id) } });

  if (!user) {
    notFound();
  }

  return (
    <main className="p-8 min-h-screen">
      <div className="text-3xl font-bold mb-6">
        <Link className="text-gray-500" href="/dashboard">داشبورد</Link>
        <span className="text-gray-400"> / </span>
        <Link className="text-gray-500" href="/dashboard/users">لیست کاربران</Link>
        <span className="text-gray-400"> / </span>
        <span className="text-gray-700">ویرایش کاربر: {user.name} </span>
      </div>
      <form action={updateUser} className="bg-white p-6 rounded-lg shadow-md max-w-lg">
        <input type="hidden" name="userId" value={user.id} />
        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">نام</label>
          <input type="text" id="name" name="name" defaultValue={user.name} required className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
        </div>
        <div className="mb-4">
          <label htmlFor="username" className="block text-gray-700 text-sm font-bold mb-2">نام کاربری</label>
          <input type="text" id="username" name="username" defaultValue={user.username} required className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
        </div>
        <div className="mb-6">
          <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">ایمیل</label>
          <input type="email" id="email" name="email" defaultValue={user.email} required className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
        </div>
        <div className="flex items-center justify-between">
          <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
            ذخیره تغییرات
          </button>
        </div>
      </form>
    </main>
  );
}