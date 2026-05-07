import { NextResponse } from "next/server";
import { generateScript } from "@shorts/ai";
import { db } from "@shorts/db";
import { generateScriptRequestSchema } from "@shorts/shared";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const requestInput = generateScriptRequestSchema.parse(body);

  const contentItem = await db.contentItem.findUnique({
    where: { id },
    include: {
      channelProfile: true,
      sourceItem: true,
      scriptVersions: true,
    },
  });

  if (!contentItem) {
    return NextResponse.json({ error: "Content item not found" }, { status: 404 });
  }

  const metadata =
    contentItem.sourceItem.metadata && typeof contentItem.sourceItem.metadata === "object" && !Array.isArray(contentItem.sourceItem.metadata)
      ? (contentItem.sourceItem.metadata as Record<string, unknown>)
      : {};

  const generated = await generateScript({
    sourceType: contentItem.sourceItem.sourceType,
    sourceTitle: contentItem.sourceItem.title,
    sourceDescription: contentItem.sourceItem.description,
    metadata,
    channelName: contentItem.channelProfile.name,
    tone: contentItem.channelProfile.tone,
    scriptStyle: contentItem.channelProfile.scriptStyle,
    targetDurationSec: contentItem.channelProfile.targetDurationSec,
  });

  const latestVersion = contentItem.scriptVersions.reduce((max, item) => Math.max(max, item.version), 0);
  const version = requestInput.regenerate || latestVersion === 0 ? latestVersion + 1 : latestVersion + 1;

  const [scriptVersion] = await db.$transaction([
    db.scriptVersion.create({
      data: {
        contentItemId: contentItem.id,
        version,
        scriptText: generated.script.script,
        prompt: generated.prompt,
        model: requestInput.model === "mock-script-writer" ? generated.model : requestInput.model,
      },
    }),
    db.contentItem.update({
      where: { id: contentItem.id },
      data: {
        title: generated.script.title,
        script: generated.script.script,
        status: "SCRIPT_GENERATED",
      },
    }),
    db.workflowJob.create({
      data: {
        type: "GENERATE_SCRIPT",
        status: "SUCCESS",
        input: { contentItemId: contentItem.id, model: requestInput.model },
        output: generated.script,
        startedAt: new Date(),
        finishedAt: new Date(),
      },
    }),
  ]);

  return NextResponse.json({
    contentItemId: contentItem.id,
    scriptVersionId: scriptVersion.id,
    scriptText: generated.script.script,
  });
}
