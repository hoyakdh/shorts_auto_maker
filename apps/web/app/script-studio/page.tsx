import Link from "next/link";
import { db } from "@shorts/db";
import { PageHeader, Panel } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function ScriptStudioIndexPage() {
  const items = await db.contentItem.findMany({
    orderBy: { updatedAt: "desc" },
    include: { channelProfile: true, sourceItem: true },
  });

  return (
    <>
      <PageHeader title="Script Studio" description="콘텐츠를 선택해 AI 프리뷰 대본을 생성하고 검수합니다." />
      <Panel>
        <div className="divide-y divide-line">
          {items.map((item) => (
            <Link key={item.id} href={`/script-studio/${item.id}`} className="block px-5 py-4 hover:bg-muted">
              <div className="font-medium">{item.title}</div>
              <div className="mt-1 text-sm text-neutral-500">
                {item.channelProfile.name} · {item.sourceItem.sourceType} · {item.status}
              </div>
            </Link>
          ))}
        </div>
      </Panel>
    </>
  );
}
