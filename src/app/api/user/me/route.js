import { NextResponse } from 'next/server'
import {prisma} from '@/utils/prisma-client'
import jwt from 'jsonwebtoken'

export async function GET(request) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const token = authHeader.split(' ')[1]

  try {
    // ۱. توکن را فقط برای استخراج ID کاربر دیکود کن
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const userId = decoded.id

    // ۲. اطلاعات کاملاً به‌روز کاربر را از دیتابیس بگیر
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, username: true, email: true, plan: true, created: true }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // ۳. اطلاعات به‌روز را به کلاینت بفرست
    return NextResponse.json(user)

  } catch (error) {
    console.error("Failed to fetch user data:", error)
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }
}