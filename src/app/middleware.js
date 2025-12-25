import { res } from "@/utils/route-handler-response"
import jwt from 'jsonwebtoken'
import { prisma } from '@/utils/prisma-client'

export async function middleware(req){

    const pathname = req.nextUrl.pathname
    const token = req.headers.get("Authorization")

    if(!token){
        return res.json({error:"UNAUTHORIZED",message:"برای ارسال پیام ابتدا وارد شوید!"},{status:401})
    }

     if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      
      // اطلاعات کامل کاربر (شامل plan) را از دیتابیس بگیر
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { id: true, plan: true } // فقط فیلدهای لازم را بگیر
      })

      if (user) {
        // اطلاعات کاربر را به header درخواست اضافه کن تا در API Routes در دسترس باشد
        const requestHeaders = new Headers(req.headers)
        requestHeaders.set('x-user-plan', user.plan)
        requestHeaders.set('x-user-id', user.id.toString())

        return NextResponse.next({
          request: {
            headers: requestHeaders,
          },
        })
      }
    } catch (error) {
      // توکن نامعتبر است، کاری نکن
    }
  }

    return res.next()
}

export const config = {
    matcher:"/api/chat/:path"
}