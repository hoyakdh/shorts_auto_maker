import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { db, Prisma } from "@shorts/db";
import { sourceItemInputSchema, sourceTypes } from "@shorts/shared";
import { PageHeader, Panel, PrimaryButton } from "@/components/ui";
import { jsonObjectFromTextarea, optionalString, requiredString } from "@/lib/form-data";

export const dynamic = "force-dynamic";

async function updateSourceItemAction(formData: FormData) {
  "use server";

  const id = requiredString(formData, "id");
  const publishedAt = optionalString(formData, "publishedAt");
  const input = sourceItemInputSchema.parse({
    sourceType: requiredString(formData, "sourceType"),
    title: requiredString(formData, "title"),
    description: optionalString(formData, "description"),
    sourceUrl: optionalString(formData, "sourceUrl"),
    thumbnailUrl: optionalString(formData, "thumbnailUrl"),
    publishedAt: publishedAt ? new Date(publishedAt).toISOString() : null,
    metadata: jsonObjectFromTextarea(formData, "metadata"),
  });

  await db.sourceItem.update({
    where: { id },
    data: {
      ...input,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      metadata: input.metadata ? (input.metadata as Prisma.InputJsonValue) : Prisma.JsonNull,
    },
  });

  revalidatePath("/source-items");
  revalidatePath(`/source-items/${id}`);
}

async function deleteSourceItemAction(formData: FormData) {
  "use server";

  const id = requiredString(formData, "id");
  await db.sourceItem.delete({ where: { id } });

  revalidatePath("/source-items");
  redirect("/source-items");
}

export default async function SourceItemDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const source = await db.sourceItem.findUnique({
    where: { id },
    include: { contentItems: { orderBy: { createdAt: "desc" }, include: { channelProfile: true } } },
  });

  if (!source) {
    notFound();
  }

  return (
    <>
      <PageHeader title="소스 상세" description={`${source.title} · ${source.sourceType}`} />
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Panel className="p-5">
          <form action={updateSourceItemAction} className="grid gap-5">
            <input type="hidden" name="id" value={source.id} />
            <label className="grid gap-2 text-sm font-medium">
              타입
              <select name="sourceType" defaultValue={source.sourceType} className="rounded-md border border-line px-3 py-2">
                {sourceTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              제목
              <input name="title" required defaultValue={source.title} className="rounded-md border border-line px-3 py-2" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              설명
              <textarea name="description" defaultValue={source.description ?? ""} className="min-h-24 rounded-md border border-line px-3 py-2" />
            </label>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                출처 URL
                <input name="sourceUrl" type="url" defaultValue={source.sourceUrl ?? ""} className="rounded-md border border-line px-3 py-2" />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                썸네일 URL
                <input name="thumbnailUrl" type="url" defaultValue={source.thumbnailUrl ?? ""} className="rounded-md border border-line px-3 py-2" />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium">
              발행 시각
              <input name="publishedAt" type="datetime-local" defaultValue={source.publishedAt ? source.publishedAt.toISOString().slice(0, 16) : ""} className="rounded-md border border-line px-3 py-2" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              metadata JSON
              <textarea
                name="metadata"
                className="min-h-72 rounded-md border border-line px-3 py-2 font-mono text-xs"
                defaultValue={JSON.stringify(source.metadata ?? {}, null, 2)}
              />
            </label>
            <div>
              <PrimaryButton>수정 저장</PrimaryButton>
            </div>
          </form>
          <form action={deleteSourceItemAction} className="mt-4">
            <input type="hidden" name="id" value={source.id} />
            <button type="submit" className="rounded-md border border-line px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-muted">
              삭제
            </button>
          </form>
        </Panel>
        <Panel>
          <div className="border-b border-line px-5 py-4">
            <h2 className="text-base font-semibold">연결된 콘텐츠</h2>
          </div>
          <div className="divide-y divide-line">
            {source.contentItems.length === 0 ? (
              <p className="px-5 py-6 text-sm text-neutral-500">아직 생성된 콘텐츠가 없습니다.</p>
            ) : (
              source.contentItems.map((item) => (
                <div key={item.id} className="px-5 py-4 text-sm">
                  <div className="font-medium">{item.title}</div>
                  <div className="mt-1 text-neutral-500">
                    {item.channelProfile.name} · {item.status}
                  </div>
                </div>
              ))
            )}
          </div>
        </Panel>
      </div>
    </>
  );
}
