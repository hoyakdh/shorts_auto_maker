import { NextResponse } from "next/server";
import { db } from "@shorts/db";
import { channelProfileInputSchema } from "@shorts/shared";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const input = channelProfileInputSchema.partial().parse(body);

  const item = await db.channelProfile.update({
    where: { id },
    data: input,
  });

  return NextResponse.json({ item });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const item = await db.channelProfile.update({
    where: { id },
    data: { isActive: false },
  });

  return NextResponse.json({ item });
}
