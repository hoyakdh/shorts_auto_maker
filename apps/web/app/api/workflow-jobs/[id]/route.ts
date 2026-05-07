import { NextResponse } from "next/server";
import { db } from "@shorts/db";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await db.workflowJob.findUnique({ where: { id } });

  if (!job) {
    return NextResponse.json({ error: "Workflow job not found" }, { status: 404 });
  }

  return NextResponse.json(job);
}
