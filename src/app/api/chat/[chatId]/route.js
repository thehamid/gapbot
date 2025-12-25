import { prisma } from "@/utils/prisma-client";
import { res } from "@/utils/route-handler-response";
import jwt from 'jsonwebtoken'

// تابع کمکی برای استخراج کاربر لاگین کرده از توکن
async function getLoggedInUser(request) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader) {
    return null
  }
  const token = authHeader;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return await prisma.user.findFirst({ where: { id: decoded.userId }, select: { id: true, username: true, password: true } })
  } catch (error) {
    return null
  }
}



export async function GET(req, { params }) {
     const loggedInUser = await getLoggedInUser(req)
      if (!loggedInUser) {
        return res.json({ error: 'Unauthorized' }, { status: 401 })
      }



    const { chatId } = await params;

    const checkConversation = await prisma.conversation.findFirst({
        where: {
            id: parseInt(chatId)
        },
        include: {
            messages: true
        }
    })

    if (checkConversation) {
        return res.json(checkConversation)
    } else {
        return res.json({ error: "CONVERSATION_NOT_FOUND", message: "گفتگویی یافت نشد!" }, { status: 404 })
    }
}


export async function DELETE(req,{params}){
     const loggedInUser = await getLoggedInUser(req)
      if (!loggedInUser) {
        return res.json({ error: 'Unauthorized' }, { status: 401 })
      }



    const { chatId } = await params;

    const deleteConversation = await prisma.conversation.delete({
        where:{
            id:parseInt(chatId)
        }
    })

    return res.json(deleteConversation)
}