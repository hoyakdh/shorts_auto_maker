import { NextResponse } from "next/server";
import { db } from "@shorts/db";
import { contentItemInputSchema, contentStatusSchema } from "@shorts/shared";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await db.contentItem.findUnique({
    where: { id },
    include: {
      channelProfile: true,
      sourceItem: true,
      scriptVersions: { orderBy: { version: "desc" } },
      ttsAssets: true,
      videoAssets: true,
    },
  });

  if (!item) {
    return NextResponse.json({ error: "Content item not found" }, { status: 404 });
  }

  return NextResponse.json({ item });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const input = contentItemInputSchema.partial().extend({
    status: contentStatusSchema.optional(),
    script: contentItemInputSchema.shape.title.optional(),
  }).parse(body);

  const item = await db.contentItem.update({
    where: { id },
    data: input,
  });

  return NextResponse.json({ item });
}
