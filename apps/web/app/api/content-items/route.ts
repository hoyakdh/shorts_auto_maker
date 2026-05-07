import { NextResponse } from "next/server";
import { db } from "@shorts/db";
import { contentItemInputSchema, contentStatusSchema } from "@shorts/shared";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const items = await db.contentItem.findMany({
    where: status ? { status: contentStatusSchema.parse(status) } : undefined,
    orderBy: { createdAt: "desc" },
    include: {
      channelProfile: true,
      sourceItem: true,
    },
  });

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const body = await request.json();
  const input = contentItemInputSchema.parse(body);

  const item = await db.contentItem.create({
    data: input,
  });

  return NextResponse.json({ item }, { status: 201 });
}
