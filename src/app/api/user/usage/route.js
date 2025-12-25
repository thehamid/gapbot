import { NextResponse } from 'next/server'
import {prisma} from '@/utils/prisma-client'
import jwt from 'jsonwebtoken'

// می‌توانید این ثابت را از یک فایل مشترک وارد کنید تا از تکرار جلوگیری شود
const PLAN_LIMITS = {
  FREE: 100,
  PRO: Infinity,
  ENTERPRISE: Infinity,
  ADMIN: Infinity,
};

// این تابع دقیقا مشابه تابع در فایل دیگر است
async function getUserMonthlyMessageCount(userId) {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const count = await prisma.messages.count({
    where: {
      conversation: { user_id: userId },
      sender: 'USER', // فقط پیام‌های کاربر را بشمار
      created: { gte: startOfMonth, lte: endOfMonth },
    },
  });
  return count;
}

async function getLoggedInUser(request) {
  // ... (این تابع بدون تغییر باقی می‌ماند)
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null
  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return await prisma.user.findUnique({ where: { id: decoded.id }, select: { id: true, plan: true } })
  } catch (error) {
    return null
  }
}

export async function GET(request) {
  const loggedInUser = await getLoggedInUser(request);
  if (!loggedInUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const used = await getUserMonthlyMessageCount(loggedInUser.id);
  const limit = PLAN_LIMITS[loggedInUser.plan];

  return NextResponse.json({
    plan: loggedInUser.plan,
    used: used,
    limit: limit === Infinity ? 'نامحدود' : limit,
  });
}