import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { channelProfileInputSchema, sourceTypes, type SourceType } from "@shorts/shared";
import { db } from "@shorts/db";
import { PageHeader, Panel, PrimaryButton } from "@/components/ui";
import { checkboxValues, commaSeparated, optionalString, requiredString } from "@/lib/form-data";
import { getDemoAdminUser } from "@/lib/admin-user";

async function createChannelProfileAction(formData: FormData) {
  "use server";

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
  const user = await getDemoAdminUser();

  const item = await db.channelProfile.create({
    data: {
      userId: user.id,
      ...input,
    },
  });

  revalidatePath("/channel-profiles");
  redirect(`/channel-profiles/${item.id}`);
}

export default function NewChannelProfilePage() {
  return (
    <>
      <PageHeader title="채널 생성" description="채널별 콘텐츠 타입, 톤, 기본 대본 스타일을 설정합니다." />
      <Panel className="p-5">
        <form action={createChannelProfileAction} className="grid max-w-3xl gap-5">
          <label className="grid gap-2 text-sm font-medium">
            채널명
            <input name="name" required className="rounded-md border border-line px-3 py-2" placeholder="오늘의 책 한입" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            설명
            <textarea name="description" className="min-h-24 rounded-md border border-line px-3 py-2" placeholder="전연령 도서 프리뷰 채널" />
          </label>
          <fieldset className="grid gap-2 text-sm">
            <legend className="font-medium">콘텐츠 타입</legend>
            <div className="flex flex-wrap gap-3">
              {sourceTypes.map((type) => (
                <label key={type} className="inline-flex items-center gap-2">
                  <input type="checkbox" name="contentTypes" value={type} defaultChecked={type === "BOOK"} />
                  {type}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="grid gap-2 text-sm font-medium">
            기본 카테고리
            <input name="defaultCategories" className="rounded-md border border-line px-3 py-2" placeholder="소설, 에세이, 인문" />
          </label>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              톤
              <input name="tone" required className="rounded-md border border-line px-3 py-2" placeholder="calm_preview" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              대본 스타일
              <input name="scriptStyle" required className="rounded-md border border-line px-3 py-2" placeholder="book_preview_all_ages" />
            </label>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              목표 길이(초)
              <input name="targetDurationSec" type="number" min={15} max={180} defaultValue={45} className="rounded-md border border-line px-3 py-2" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              기본 영상 템플릿
              <input name="videoTemplateKey" className="rounded-md border border-line px-3 py-2" placeholder="soft_book_preview_card" />
            </label>
          </div>
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input name="isActive" type="checkbox" defaultChecked />
            활성 상태
          </label>
          <div>
            <PrimaryButton>채널 저장</PrimaryButton>
          </div>
        </form>
      </Panel>
    </>
  );
}
