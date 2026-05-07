import { NextResponse } from "next/server";
import { db } from "@shorts/db";
import { channelProfileInputSchema } from "@shorts/shared";
import { getDemoAdminUser } from "@/lib/admin-user";

export async function GET() {
  const items = await db.channelProfile.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const body = await request.json();
  const input = channelProfileInputSchema.parse(body);
  const user = await getDemoAdminUser();

  const item = await db.channelProfile.create({
    data: {
      userId: user.id,
      ...input,
    },
  });

  return NextResponse.json({ item }, { status: 201 });
}
