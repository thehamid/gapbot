import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-gray-50 bg-zinc-900">
      <div className="flex flex-col items-center text-center">
        {/* <div className="bg-blue-100 text-blue-600 p-4 rounded-full shadow-md mb-6">
          <Bot className="w-16 h-16" />
        </div> */}
        <h1 className="text-4xl font-bold mb-4">صفحه مورد نظر پیدا نشد</h1>
        <p className="text-gray-600 mb-8 max-w-md">
          به نظر می‌رسد که در مسیر اشتباهی هستید. 
        </p>
        <div className="flex gap-4">
          <Link
            href="/"
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-all"
          >
            بازگشت به خانه
          </Link>
          <Link
            href="/"
            className="flex items-center px-6 py-3 bg-zinc-500 text-gray-800 rounded-lg shadow hover:bg-zinc-600 transition-all"
          >
           شروع گفتگو با گپ بات
          </Link>
        </div>
      </div>
    </div>
  );
}
