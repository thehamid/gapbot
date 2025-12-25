export default function Loading() {
  return (

    <main className="flex items-center justify-center min-h-screen bg-zinc-900">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-600 text-lg">در حال بارگذاری...</p>
      </div>
    </main>

  )
}
