'use client' 

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Error({ error, reset }) {
  const router = useRouter()

  useEffect(() => {
    console.error('An error occurred:', error)
  }, [error])

  return (
    <main className="flex items-center justify-center min-h-screen bg-zinc-900 p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md text-center">
        <div className="text-6xl mb-4">😵‍💫</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">خطایی رخ داد!</h2>
        <p className="text-gray-600 mb-6">
          متاسفانه در پردازش درخواست شما مشکلی پیش آمد. لطفاً دوباره تلاش کنید.
        </p>
        
        <div className="flex gap-3 justify-center">
          <button
            onClick={reset}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            تلاش مجدد
          </button>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition-colors"
          >
            بازگشت به خانه
          </button>
        </div>
      </div>
    </main>
  )
}