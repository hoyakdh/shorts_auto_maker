import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { channelProfileInputSchema, sourceTypes, type SourceType } from "@shorts/shared";
import { db } from "@shorts/db";
import { PageHeader, Panel, PrimaryButton } from "@/components/ui";
import { checkboxValues, commaSeparated, optionalString, requiredString } from "@/lib/form-data";

export const dynamic = "force-dynamic";

async function updateChannelProfileAction(formData: FormData) {
  "use server";

  const id = requiredString(formData, "id");
  const input = channelProfileInputSchema.parse({
    name: requiredString(formData, "name"),
    description: optionalString(formData, "description"),
    contentTypes: checkboxValues<SourceType>(formData, "contentTypes"),
    defaultCategories: commaSeparated(formData, "defaultCategories"),
    tone: requiredString(formData, "tone"),
    scriptStyle: requiredString(formData, "scriptStyle"),
    targetDurationSec: requiredString(formData, "targetDurationSec"),
    videoTemplateKey: optionalString(formData, "videoTemplateKey"),
    isActive: formData.get("isActive") === "on",
  });

  await db.channelProfile.update({
    where: { id },
    data: input,
  });

  revalidatePath("/channel-profiles");
  revalidatePath(`/channel-profiles/${id}`);
}

async function deactivateChannelProfileAction(formData: FormData) {
  "use server";

  const id = requiredString(formData, "id");
  await db.channelProfile.update({
    where: { id },
    data: { isActive: false },
  });

  revalidatePath("/channel-profiles");
  redirect("/channel-profiles");
}

export default async function ChannelProfileDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = await db.channelProfile.findUnique({
    where: { id },
    include: { _count: { select: { contentItems: true } } },
  });

  if (!profile) {
    notFound();
  }

  return (
    <>
      <PageHeader title="채널 상세" description={`${profile.name} · 생성 콘텐츠 ${profile._count.contentItems}개`} />
      <Panel className="p-5">
        <form action={updateChannelProfileAction} className="grid max-w-3xl gap-5">
          <input type="hidden" name="id" value={profile.id} />
          <label className="grid gap-2 text-sm font-medium">
            채널명
            <input name="name" required defaultValue={profile.name} className="rounded-md border border-line px-3 py-2" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            설명
            <textarea name="description" defaultValue={profile.description ?? ""} className="min-h-24 rounded-md border border-line px-3 py-2" />
          </label>
          <fieldset className="grid gap-2 text-sm">
            <legend className="font-medium">콘텐츠 타입</legend>
            <div className="flex flex-wrap gap-3">
              {sourceTypes.map((type) => (
                <label key={type} className="inline-flex items-center gap-2">
                  <input type="checkbox" name="contentTypes" value={type} defaultChecked={profile.contentTypes.includes(type)} />
                  {type}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="grid gap-2 text-sm font-medium">
            기본 카테고리
            <input name="defaultCategories" defaultValue={profile.defaultCategories.join(", ")} className="rounded-md border border-line px-3 py-2" />
          </label>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              톤
              <input name="tone" required defaultValue={profile.tone} className="rounded-md border border-line px-3 py-2" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              대본 스타일
              <input name="scriptStyle" required defaultValue={profile.scriptStyle} className="rounded-md border border-line px-3 py-2" />
            </label>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              목표 길이(초)
              <input name="targetDurationSec" type="number" min={15} max={180} defaultValue={profile.targetDurationSec} className="rounded-md border border-line px-3 py-2" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              기본 영상 템플릿
              <input name="videoTemplateKey" defaultValue={profile.videoTemplateKey ?? ""} className="rounded-md border border-line px-3 py-2" />
            </label>
          </div>
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input name="isActive" type="checkbox" defaultChecked={profile.isActive} />
            활성 상태
          </label>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton>수정 저장</PrimaryButton>
          </div>
        </form>
        <form action={deactivateChannelProfileAction} className="mt-4">
          <input type="hidden" name="id" value={profile.id} />
          <button type="submit" className="rounded-md border border-line px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-muted">
            비활성화
          </button>
        </form>
      </Panel>
    </>
  );
}
