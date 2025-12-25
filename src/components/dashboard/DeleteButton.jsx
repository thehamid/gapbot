'use client'; // این خط به Next.js می‌گوید که این یک کامپوننت کلاینت است

import { useFormStatus } from 'react-dom';

// کامپوننت دکمه حذف که اکشن سرور و آیدی کاربر را به عنوان ورودی می‌گیرد
export default function DeleteButton({ deleteUserAction, userId }) {
  // useFormStatus به ما می‌گوید آیا فرم در حال ارسال است یا نه
  const { pending } = useFormStatus();

  // این تابع فقط در مرورگر اجرا می‌شود
  const handleClick = (event) => {
    // اگر کاربر روی دکمه "Cancel" در پنجره تایید کلیک کرد، از ارسال فرم جلوگیری کن
    if (!confirm('آیا از حذف این کاربر مطمئن هستید؟')) {
      event.preventDefault();
    }
  };

  return (
    <form action={deleteUserAction}>
      <input type="hidden" name="userId" value={userId} />
      <button
        type="submit"
        className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 disabled:bg-gray-400"
        onClick={handleClick}
        disabled={pending} // در حین ارسال، دکمه غیرفعال می‌شود
      >
        {pending ? 'در حال حذف...' : 'حذف'}
      </button>
    </form>
  );
}