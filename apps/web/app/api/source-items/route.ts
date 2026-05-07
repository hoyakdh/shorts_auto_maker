import { NextResponse } from "next/server";
import { db, Prisma } from "@shorts/db";
import { sourceItemInputSchema, sourceTypeSchema } from "@shorts/shared";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sourceType = searchParams.get("sourceType");
  const parsedSourceType = sourceType ? sourceTypeSchema.parse(sourceType) : undefined;

  const items = await db.sourceItem.findMany({
    where: parsedSourceType ? { sourceType: parsedSourceType } : undefined,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const body = await request.json();
  const input = sourceItemInputSchema.parse(body);

  const item = await db.sourceItem.create({
    data: {
      ...input,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      metadata: input.metadata ? (input.metadata as Prisma.InputJsonValue) : Prisma.JsonNull,
    },
  });

  return NextResponse.json({ item }, { status: 201 });
}
