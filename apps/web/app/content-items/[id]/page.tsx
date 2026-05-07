import Link from "next/link";
import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { db } from "@shorts/db";
import { contentItemInputSchema, contentStatusSchema, contentStatuses } from "@shorts/shared";
import { Badge, PageHeader, Panel, PrimaryButton } from "@/components/ui";
import { optionalInt, requiredString } from "@/lib/form-data";

export const dynamic = "force-dynamic";

async function updateContentItemAction(formData: FormData) {
  "use server";

  const id = requiredString(formData, "id");
  const input = contentItemInputSchema.parse({
    channelProfileId: requiredString(formData, "channelProfileId"),
    sourceItemId: requiredString(formData, "sourceItemId"),
    title: requiredString(formData, "title"),
    durationSec: optionalInt(formData, "durationSec"),
  });
  const status = contentStatusSchema.parse(requiredString(formData, "status"));

  await db.contentItem.update({
    where: { id },
    data: {
      channelProfileId: input.channelProfileId,
      sourceItemId: input.sourceItemId,
      title: input.title,
      durationSec: input.durationSec,
      status,
    },
  });

  revalidatePath("/content-items");
  revalidatePath(`/content-items/${id}`);
}

async function deleteContentItemAction(formData: FormData) {
  "use server";

  const id = requiredString(formData, "id");
  await db.contentItem.delete({ where: { id } });

  revalidatePath("/content-items");
  redirect("/content-items");
}

export default async function ContentItemDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [item, channels, sources] = await Promise.all([
    db.contentItem.findUnique({
      where: { id },
      include: {
        channelProfile: true,
        sourceItem: true,
        scriptVersions: { orderBy: { version: "desc" } },
      },
    }),
    db.channelProfile.findMany({ orderBy: { createdAt: "desc" } }),
    db.sourceItem.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  if (!item) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title="콘텐츠 상세"
        description={`${item.channelProfile.name} · ${item.sourceItem.sourceType}`}
        action={
          <Link className="inline-flex rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-teal-800" href={`/script-studio/${item.id}`}>
            Script Studio
          </Link>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Panel className="p-5">
          <form action={updateContentItemAction} className="grid gap-5">
            <input type="hidden" name="id" value={item.id} />
            <label className="grid gap-2 text-sm font-medium">
              제목
              <input name="title" required defaultValue={item.title} className="rounded-md border border-line px-3 py-2" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              채널
              <select name="channelProfileId" defaultValue={item.channelProfileId} className="rounded-md border border-line px-3 py-2">
                {channels.map((channel) => (
                  <option key={channel.id} value={channel.id}>
                    {channel.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              소스
              <select name="sourceItemId" defaultValue={item.sourceItemId} className="rounded-md border border-line px-3 py-2">
                {sources.map((source) => (
                  <option key={source.id} value={source.id}>
                    [{source.sourceType}] {source.title}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                상태
                <select name="status" defaultValue={item.status} className="rounded-md border border-line px-3 py-2">
                  {contentStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium">
                목표 길이(초)
                <input name="durationSec" type="number" min={15} max={180} defaultValue={item.durationSec ?? ""} className="rounded-md border border-line px-3 py-2" />
              </label>
            </div>
            <div>
              <PrimaryButton>수정 저장</PrimaryButton>
            </div>
          </form>
          <form action={deleteContentItemAction} className="mt-4">
            <input type="hidden" name="id" value={item.id} />
            <button type="submit" className="rounded-md border border-line px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-muted">
              삭제
            </button>
          </form>
        </Panel>
        <Panel>
          <div className="border-b border-line px-5 py-4">
            <h2 className="text-base font-semibold">대본 버전</h2>
          </div>
          <div className="divide-y divide-line">
            {item.scriptVersions.length === 0 ? (
              <p className="px-5 py-6 text-sm text-neutral-500">아직 대본 버전이 없습니다.</p>
            ) : (
              item.scriptVersions.map((version) => (
                <div key={version.id} className="px-5 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Badge>v{version.version}</Badge>
                    <span className="text-neutral-500">{version.model ?? "unknown model"}</span>
                  </div>
                  <p className="mt-2 line-clamp-3 whitespace-pre-line text-neutral-700">{version.scriptText}</p>
                </div>
              ))
            )}
          </div>
        </Panel>
      </div>
    </>
  );
}
