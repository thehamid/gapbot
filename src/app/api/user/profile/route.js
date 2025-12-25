import { NextResponse } from 'next/server'
import {prisma} from '@/utils/prisma-client'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

// تابع کمکی برای استخراج کاربر لاگین کرده از توکن
async function getLoggedInUser(request) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }
  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return await prisma.user.findFirst({ where: { id: decoded.userId }, select: { id: true, username: true, password: true } })
  } catch (error) {
    return null
  }
}

// --- GET: دریافت اطلاعات پروفایل بر اساس username ---
export async function GET(request) {
  const loggedInUser = await getLoggedInUser(request)
  if (!loggedInUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const username = searchParams.get('username')

  if (!username) {
    return NextResponse.json({ error: 'Username is required' }, { status: 400 })
  }

  const profileUser = await prisma.user.findFirst({
    where: { username: username },
    select: { id: true, name: true, username: true, email: true, created: true }
  })

  if (!profileUser) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  return NextResponse.json(profileUser)
}

// --- PUT: آپدیت اطلاعات پروفایل ---
export async function PUT(request) {
  const loggedInUser = await getLoggedInUser(request)
  if (!loggedInUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { name, oldPassword, newPassword, username } = await request.json()

  // **چک امنیتی مهم:** آیا کاربر لاگین کرده اجازه ویرایش این پروفایل را دارد؟
  if (loggedInUser.username !== username) {
    return NextResponse.json({ error: 'Forbidden: You can only edit your own profile' }, { status: 403 })
  }
  
  const updateData = {}
  if (name) updateData.name = name

  if (newPassword) {
    if (!oldPassword) {
      return NextResponse.json({ error: 'Old password is required to set a new password' }, { status: 400 })
    }
    const isOldPasswordCorrect = await bcrypt.compare(oldPassword, loggedInUser.password)
    if (!isOldPasswordCorrect) {
      return NextResponse.json({ error: 'Old password is incorrect' }, { status: 403 })
    }
    updateData.password = await bcrypt.hash(newPassword, 10)
  }

  if (Object.keys(updateData).length === 0) {
    return NextResponse.json({ error: 'No valid fields to update' }, { status: 400 });
  }

  try {
    const updatedUser = await prisma.user.update({
      where: { id: loggedInUser.id }, // آپدیت بر اساس ID کاربر لاگین کرده
      data: updateData,
      select: { id: true, name: true, username: true, email: true, created: true }
    })
    return NextResponse.json(updatedUser)
  } catch (error) {
    console.error("Update profile error:", error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}