import { NextResponse } from "next/server";
import { db, Prisma } from "@shorts/db";
import { sourceItemInputSchema } from "@shorts/shared";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const input = sourceItemInputSchema.partial().parse(body);

  const item = await db.sourceItem.update({
    where: { id },
    data: {
      ...input,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : undefined,
      metadata: input.metadata === null ? Prisma.JsonNull : input.metadata ? (input.metadata as Prisma.InputJsonValue) : undefined,
    },
  });

  return NextResponse.json({ item });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await db.sourceItem.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
