import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@shorts/db";
import { contentItemInputSchema } from "@shorts/shared";
import { PageHeader, Panel, PrimaryButton } from "@/components/ui";
import { optionalInt, requiredString } from "@/lib/form-data";

export const dynamic = "force-dynamic";

async function createContentItemAction(formData: FormData) {
  "use server";

  const input = contentItemInputSchema.parse({
    channelProfileId: requiredString(formData, "channelProfileId"),
    sourceItemId: requiredString(formData, "sourceItemId"),
    title: requiredString(formData, "title"),
    durationSec: optionalInt(formData, "durationSec"),
  });

  const item = await db.contentItem.create({ data: input });

  revalidatePath("/content-items");
  redirect(`/content-items/${item.id}`);
}

export default async function NewContentItemPage() {
  const [channels, sources] = await Promise.all([
    db.channelProfile.findMany({ where: { isActive: true }, orderBy: { createdAt: "desc" } }),
    db.sourceItem.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <>
      <PageHeader title="콘텐츠 생성" description="ChannelProfile과 SourceItem을 연결해 제작 단위 콘텐츠를 만듭니다." />
      <Panel className="p-5">
        <form action={createContentItemAction} className="grid max-w-3xl gap-5">
          <label className="grid gap-2 text-sm font-medium">
            제목
            <input name="title" required className="rounded-md border border-line px-3 py-2" placeholder="오늘의 책 한입 - 책 제목" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            채널
            <select name="channelProfileId" required className="rounded-md border border-line px-3 py-2">
              <option value="">채널 선택</option>
              {channels.map((channel) => (
                <option key={channel.id} value={channel.id}>
                  {channel.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            소스
            <select name="sourceItemId" required className="rounded-md border border-line px-3 py-2">
              <option value="">소스 선택</option>
              {sources.map((source) => (
                <option key={source.id} value={source.id}>
                  [{source.sourceType}] {source.title}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            목표 길이(초)
            <input name="durationSec" type="number" min={15} max={180} className="rounded-md border border-line px-3 py-2" />
          </label>
          <div>
            <PrimaryButton>콘텐츠 저장</PrimaryButton>
          </div>
        </form>
      </Panel>
    </>
  );
}
