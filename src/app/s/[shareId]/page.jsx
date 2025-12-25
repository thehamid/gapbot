'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Skeleton, message } from 'antd'
import Markdown from 'react-markdown'

const SharedMessage = ({ message }) => {
  const isPersian = (text) => /[\u0600-\u06FF]/.test(text);
  return (
    <div  className={`${
                    message.sender === "BOT" ? "w-[700px]" : "bg-zinc-200 max-w-xs"
                  } rounded-lg p-3 mb-3 w-fit `}
      style={{
        alignSelf: message.sender === "BOT" ? "flex-end" : "flex-start",
        whiteSpace: "pre-wrap",
        direction: isPersian(message.content) ? "rtl" : "ltr",
      }}
    >
      <p className="text-xs text-gray-400 mb-1">{new Date(message.created).toLocaleTimeString()}</p>
      <Markdown>{message.content}</Markdown>
    </div>
  );
};

export default function SharedChatPage() {
  const params = useParams()
  const router = useRouter()
  const [chatData, setChatData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const shareId = params.shareId
    if (!shareId) {
      setError('لینک اشتراک‌گذاری نامعتبر است.')
      return
    }

    const fetchSharedChat = async () => {
      try {
        // دریافت اطلاعات از API جدید
        const response = await fetch(`/api/share/${shareId}`)
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch shared chat');
        }
        const data = await response.json()
        setChatData(data)
      } catch (e) {
        console.error(e);
        setError(e.message || 'خطا در خواندن اطلاعات گفتگو.');
      }
    }
    
    fetchSharedChat();
  }, [params.shareId])

  if (error) {
    return (
      <main className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">خطا</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </main>
    )
  }

  if (!chatData) {
    return (
      <main className="flex items-center justify-center min-h-screen bg-gray-100">
        <Skeleton active paragraph={{ rows: 2 }} />
      </main>
    )
  }

  return (
    <main className="bg-gray-100 min-h-screen">
      <header className="bg-white shadow-sm border-b p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">{chatData.title}</h1>
            <p className="text-sm text-gray-500">
              گفتگوی به اشتراک گذاشته شده در {new Date(chatData.created).toLocaleDateString('fa-IR')}
            </p>
          </div>
          <Link href="/" className="flex items-center gap-2 !text-gray-600 hover:text-blue-800">
            <ArrowLeft className="w-5 h-5" />
            شروع گفتگوی جدید
          </Link>
        </div>
      </header>

      <div className="w-full mx-auto py-4 px-20  m-4 rounded-lg h-[calc(100vh-180px)] overflow-y-auto">
        {chatData.messages.map((message, index) => (
          <SharedMessage key={index} message={message} />
        ))}
      </div>
    </main>
  )
}