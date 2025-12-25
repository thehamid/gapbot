import { NextResponse } from 'next/server'
import {prisma} from '@/utils/prisma-client'

export async function GET(request, { params }) {
  const { shareId } = await params

  try {
    // پیدا کردن رکورد اشتراک‌گذاری و واکشی اطلاعات گفتگو
    const sharedConversation = await prisma.sharedConversation.findUnique({
      where: { id: shareId },
      include: {
        conversation: {
          include: {
            messages: {
              orderBy: { created: 'asc' }
            }
          }
        }
      }
    })

    if (!sharedConversation) {
      return NextResponse.json({ error: 'Shared conversation not found' }, { status: 404 })
    }

    // آماده‌سازی داده‌ها برای ارسال به کلاینت
    const chatData = {
      title: sharedConversation.conversation.title,
      created: sharedConversation.conversation.created,
      messages: sharedConversation.conversation.messages.map(msg => ({
        sender: msg.sender,
        content: msg.content,
        created: msg.created
      }))
    }

    return NextResponse.json(chatData)

  } catch (error) {
    console.error("Fetch shared chat error:", error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}