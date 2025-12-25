'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Modal({ children }) {
  const router = useRouter()

  const handleClose = () => {
    router.back() 
  }

  // بستن مدال با کلید Esc
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        handleClose()
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
      onClick={handleClose}
    >
      <div
        className="bg-zinc-900 text-white rounded-xl p-4 w-full h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()} 
      >
        <button
          onClick={handleClose}
          className="p-1 rounded-full hover:bg-zinc-700 self-end transition-colors"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  )
}