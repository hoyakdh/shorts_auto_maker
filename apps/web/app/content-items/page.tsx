import Link from "next/link";
import { db } from "@shorts/db";
import { Badge, PageHeader, Panel } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function ContentItemsPage() {
  const items = await db.contentItem.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      channelProfile: true,
      sourceItem: true,
      scriptVersions: { orderBy: { version: "desc" }, take: 1 },
    },
  });

  return (
    <>
      <PageHeader
        title="Content Items"
        description="제작 단위 콘텐츠의 대본, TTS, 영상 렌더링 상태를 관리합니다."
        action={
          <Link className="inline-flex rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-teal-800" href="/content-items/new">
            콘텐츠 생성
          </Link>
        }
      />
      <Panel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left text-sm">
            <thead className="border-b border-line bg-muted text-xs uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-3">제목</th>
                <th className="px-5 py-3">채널</th>
                <th className="px-5 py-3">타입</th>
                <th className="px-5 py-3">상태</th>
                <th className="px-5 py-3">대본</th>
                <th className="px-5 py-3">작업</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="px-5 py-4 font-medium">{item.title}</td>
                  <td className="px-5 py-4">{item.channelProfile.name}</td>
                  <td className="px-5 py-4">
                    <Badge>{item.sourceItem.sourceType}</Badge>
                  </td>
                  <td className="px-5 py-4">{item.status}</td>
                  <td className="px-5 py-4">{item.scriptVersions[0] ? `v${item.scriptVersions[0].version}` : "-"}</td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-3">
                      <Link className="text-sm font-medium text-brand hover:text-teal-800" href={`/content-items/${item.id}`}>
                        상세/수정
                      </Link>
                      <Link className="text-sm font-medium text-brand hover:text-teal-800" href={`/script-studio/${item.id}`}>
                        Script Studio
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
