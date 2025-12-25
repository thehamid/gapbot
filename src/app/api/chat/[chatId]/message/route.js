

import { OllamaConnector } from "@/utils/ollama-connector"
import { prisma } from "@/utils/prisma-client"
import { res } from "@/utils/route-handler-response"
import jwt from 'jsonwebtoken'

const PLAN_LIMITS = {
  FREE: 100,
  PRO: Infinity, 
  ENTERPRISE: Infinity,
  ADMIN: Infinity,
};

// تابع برای شمارش پیام‌های ماهانه یک کاربر
async function getUserMonthlyMessageCount(userId) {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const count = await prisma.messages.count({
    where: {
      conversation: {
        user_id: userId, 
      },
      sender: 'USER', 
      created: {
        gte: startOfMonth,
        lte: endOfMonth,
      },
    },
  });

  return count;
}

// تابع کمکی برای استخراج کاربر لاگین کرده از توکن
async function getLoggedInUser(request) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader) {
    return null
  }
  const token = authHeader;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return await prisma.user.findUnique({ where: { id: decoded.userId }, select: { id: true, username: true,plan: true } })
  } catch (error) {
    return null
  }
}

export async function POST(req) {

     const loggedInUser = await getLoggedInUser(req)
      if (!loggedInUser) {
        return res.json({ error: 'Unauthorized' }, { status: 401 })
      }

    const { conv_id, content, sender } = await req.json()

        const userPlanLimit = PLAN_LIMITS[loggedInUser.plan];
  
  if (userPlanLimit !== Infinity) {
    const currentMessageCount = await getUserMonthlyMessageCount(loggedInUser.id);

    if (currentMessageCount >= userPlanLimit) {
      return NextResponse.json(
        { error: `شما به سقف ماهانه (${userPlanLimit} پیام) برای پلن ${loggedInUser.plan} خود رسیده‌اید. برای ارسال پیام بیشتر، پلن خود را ارتقا دهید.` },
        { status: 403 }
      );
    }
  }






    const {created_at,content:response} =await OllamaConnector(content)

    // let cleanedResponse = response
    // .replace(/<think>[\s\S]*?<\/think>/g, "")
    // .replace(/\n{2,}/g, "\n")
    // .trim();
    // console.log(created_at,cleanedResponse , "is AIResponse")
    // console.log(response , "is response")
    
    await prisma.conversation.update({
        where: {
            id: conv_id
        },
        data: {
            messages: {
                create: {
                    content,
                    sender
                }
            }
        },
        select: {
            messages: true
        }
    })

    const createBotMessage = await prisma.conversation.update({
        where: {
            id: conv_id
        },
        data: {
            messages: {
                create: {
                    content:response,
                    sender:"BOT",
                    // created:new Date(created_at)
                }
            }
        },
        select: {
            messages: true
        }
    })

    return res.json(createBotMessage)
}

export async function PUT(req) {
     const loggedInUser = await getLoggedInUser(req)
      if (!loggedInUser) {
        return res.json({ error: 'Unauthorized' }, { status: 401 })
      }


    const { conv_id, content, sender, created } = await req.json()

    const updateMessage = await prisma.messages.update({
        where: {
            created_conversation_id: {
                conversation_id: conv_id,
                created
            }
        },
        data: {
            content,
            sender,

        }
    })

    return res.json(updateMessage)
}