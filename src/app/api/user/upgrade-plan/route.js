import { NextResponse } from "next/server";
import { prisma } from "@/utils/prisma-client";
import jwt from "jsonwebtoken";

// تابع کمکی برای استخراج کاربر لاگین کرده از توکن
async function getLoggedInUser(request) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded);
    return await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, username: true },
    });
  } catch (error) {
    return null;
  }
}

export async function POST(request) {
  try {
    const loggedInUser = await getLoggedInUser(request);
    if (!loggedInUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { plan } = await request.json();

    if (!plan) {
      return NextResponse.json(
        { error: "Bad Request: Plan is required" },
        { status: 400 }
      );
    }

    const validPlans = ["FREE", "PRO", "ENTERPRISE"];
    if (!validPlans.includes(plan)) {
      return NextResponse.json(
        { error: "Bad Request: Invalid plan" },
        { status: 400 }
      );
    }

    const updatedUser = await prisma.user.update({
      where: { id: loggedInUser.id },
      data: { plan: plan },
      select: {
        id: true,
        name: true,
        email: true,
        username: true,
        plan: true,
        created: true,
      },
    });

    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    console.error("Upgrade plan error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
