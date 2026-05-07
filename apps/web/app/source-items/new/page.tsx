import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@shorts/db";
import { sourceItemInputSchema } from "@shorts/shared";
import { db } from "@shorts/db";
import { PageHeader, Panel, PrimaryButton } from "@/components/ui";
import { commaSeparated, optionalString, requiredString } from "@/lib/form-data";

async function createBookSourceAction(formData: FormData) {
  "use server";

  const metadata = {
    isbn: optionalString(formData, "isbn"),
    author: optionalString(formData, "author"),
    publisher: optionalString(formData, "publisher"),
    publishedDate: optionalString(formData, "publishedDate"),
    category: optionalString(formData, "category"),
    themes: commaSeparated(formData, "themes"),
    readingMood: commaSeparated(formData, "readingMood"),
    recommendationPoints: commaSeparated(formData, "recommendationPoints"),
    spoilerLevel: requiredString(formData, "spoilerLevel") || "none",
  };

  const input = sourceItemInputSchema.parse({
    sourceType: "BOOK",
    title: requiredString(formData, "title"),
    description: optionalString(formData, "description"),
    thumbnailUrl: optionalString(formData, "thumbnailUrl"),
    metadata,
  });

  const item = await db.sourceItem.create({
    data: {
      ...input,
      metadata: input.metadata ? (input.metadata as Prisma.InputJsonValue) : Prisma.JsonNull,
    },
  });

  revalidatePath("/source-items");
  redirect(`/source-items/${item.id}`);
}

export default function NewSourceItemPage() {
  return (
    <>
      <PageHeader title="BOOK 소스 등록" description="도서 프리뷰 제작에 필요한 원본 정보와 메타데이터를 입력합니다." />
      <Panel className="p-5">
        <form action={createBookSourceAction} className="grid max-w-3xl gap-5">
          <label className="grid gap-2 text-sm font-medium">
            책 제목
            <input name="title" required className="rounded-md border border-line px-3 py-2" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            소개 메모
            <textarea name="description" className="min-h-24 rounded-md border border-line px-3 py-2" />
          </label>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              저자
              <input name="author" className="rounded-md border border-line px-3 py-2" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              출판사
              <input name="publisher" className="rounded-md border border-line px-3 py-2" />
            </label>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              ISBN
              <input name="isbn" className="rounded-md border border-line px-3 py-2" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              출간일
              <input name="publishedDate" type="date" className="rounded-md border border-line px-3 py-2" />
            </label>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              카테고리
              <input name="category" className="rounded-md border border-line px-3 py-2" placeholder="인문" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              스포일러 레벨
              <select name="spoilerLevel" defaultValue="none" className="rounded-md border border-line px-3 py-2">
                <option value="none">none</option>
                <option value="light">light</option>
                <option value="full">full</option>
              </select>
            </label>
          </div>
          <label className="grid gap-2 text-sm font-medium">
            테마
            <input name="themes" className="rounded-md border border-line px-3 py-2" placeholder="삶, 회복, 관점" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            독서 분위기
            <input name="readingMood" className="rounded-md border border-line px-3 py-2" placeholder="차분한, 따뜻한" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            추천 포인트
            <input name="recommendationPoints" className="rounded-md border border-line px-3 py-2" placeholder="첫 독서, 선물용" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            표지 이미지 URL
            <input name="thumbnailUrl" type="url" className="rounded-md border border-line px-3 py-2" />
          </label>
          <div>
            <PrimaryButton>소스 저장</PrimaryButton>
          </div>
        </form>
      </Panel>
    </>
  );
}
