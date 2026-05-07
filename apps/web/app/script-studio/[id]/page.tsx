import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { generateScript } from "@shorts/ai";
import { db } from "@shorts/db";
import { PageHeader, Panel, PrimaryButton } from "@/components/ui";

export const dynamic = "force-dynamic";

async function generateScriptAction(formData: FormData) {
  "use server";

  const id = String(formData.get("id"));
  const contentItem = await db.contentItem.findUniqueOrThrow({
    where: { id },
    include: { channelProfile: true, sourceItem: true, scriptVersions: true },
  });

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

  const nextVersion = contentItem.scriptVersions.length + 1;

  await db.$transaction([
    db.scriptVersion.create({
      data: {
        contentItemId: contentItem.id,
        version: nextVersion,
        scriptText: generated.script.script,
        prompt: generated.prompt,
        model: generated.model,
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
        input: { contentItemId: contentItem.id },
        output: generated.script,
        startedAt: new Date(),
        finishedAt: new Date(),
      },
    }),
  ]);

  revalidatePath(`/script-studio/${id}`);
  redirect(`/script-studio/${id}`);
}

async function saveScriptAction(formData: FormData) {
  "use server";

  const id = String(formData.get("id"));
  const script = String(formData.get("script") ?? "");

  await db.contentItem.update({
    where: { id },
    data: { script },
  });

  revalidatePath(`/script-studio/${id}`);
}

export default async function ScriptStudioDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await db.contentItem.findUnique({
    where: { id },
    include: {
      channelProfile: true,
      sourceItem: true,
      scriptVersions: { orderBy: { version: "desc" } },
    },
  });

  if (!item) {
    return (
      <>
        <PageHeader title="Script Studio" />
        <Panel className="p-5 text-sm text-neutral-600">콘텐츠를 찾을 수 없습니다.</Panel>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Script Studio" description={item.title} />
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Panel className="p-5">
          <h2 className="text-base font-semibold">Source</h2>
          <dl className="mt-4 grid gap-3 text-sm">
            <div>
              <dt className="text-neutral-500">채널</dt>
              <dd className="mt-1 font-medium">{item.channelProfile.name}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">소스 타입</dt>
              <dd className="mt-1 font-medium">{item.sourceItem.sourceType}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">원본 제목</dt>
              <dd className="mt-1 font-medium">{item.sourceItem.title}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">설명</dt>
              <dd className="mt-1 leading-6">{item.sourceItem.description ?? "-"}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">톤 / 스타일</dt>
              <dd className="mt-1">
                {item.channelProfile.tone} · {item.channelProfile.scriptStyle}
              </dd>
            </div>
          </dl>
          <form action={generateScriptAction} className="mt-6">
            <input type="hidden" name="id" value={item.id} />
            <PrimaryButton>{item.script ? "대본 재생성" : "대본 생성"}</PrimaryButton>
          </form>
        </Panel>
        <Panel className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold">Script</h2>
            <span className="text-sm text-neutral-500">
              {item.scriptVersions[0] ? `v${item.scriptVersions[0].version}` : "No version"}
            </span>
          </div>
          <form action={saveScriptAction}>
            <input type="hidden" name="id" value={item.id} />
            <textarea
              name="script"
              className="min-h-[420px] w-full resize-y rounded-md border border-line bg-white p-4 text-sm leading-7 outline-none focus:border-brand"
              defaultValue={item.script ?? ""}
              placeholder="대본 생성 버튼을 눌러 초안을 만드세요."
            />
            <div className="mt-4">
              <PrimaryButton>저장</PrimaryButton>
            </div>
          </form>
        </Panel>
      </div>
    </>
  );
}
