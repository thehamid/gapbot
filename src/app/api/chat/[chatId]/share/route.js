import { NextResponse } from 'next/server'
import {prisma} from '@/utils/prisma-client'
import jwt from 'jsonwebtoken'
import { nanoid } from 'nanoid' // وارد کردن nanoid

// تابع کمکی برای گرفتن کاربر لاگین کرده
async function getLoggedInUser(request) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null
  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return await prisma.user.findUnique({ where: { id: decoded.id } })
  } catch (error) {
    return null
  }
}

export async function POST(request, { params }) {
  const loggedInUser = await getLoggedInUser(request)
  if (!loggedInUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { chatId } = await params
  const conversationId = parseInt(chatId, 10)
  if (isNaN(conversationId)) {
    return NextResponse.json({ error: 'Invalid Chat ID' }, { status: 400 })
  }

  try {
    // بررسی اینکه آیا این گفتگو متعلق به کاربر است
    const conversation = await prisma.conversation.findFirst({
      where: {
        id: conversationId,
        user_id: loggedInUser.id,
      },
    })

    if (!conversation) {
      return NextResponse.json({ error: 'Conversation not found or access denied' }, { status: 404 })
    }

    // ایجاد یک رکورد جدید برای اشتراک‌گذاری
    const shareRecord = await prisma.sharedConversation.create({
      data: {
        conversationId: conversation.id,
        id: nanoid(12), // تولید یک ID کوتاه و یکتا با طول ۱۲ کاراکتر
      },
    })

    // ساختن لینک کوتاه و یکتا
    const shareUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/s/${shareRecord.id}`

    return NextResponse.json({ shareUrl })

  } catch (error) {
    console.error("Share creation error:", error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}