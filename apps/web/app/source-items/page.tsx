import Link from "next/link";
import { db } from "@shorts/db";
import { Badge, PageHeader, Panel } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function SourceItemsPage() {
  const sources = await db.sourceItem.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { contentItems: true } } },
  });

  return (
    <>
      <PageHeader
        title="Source Items"
        description="뉴스, 도서, 영화, 드라마 원본 소스를 등록하고 제작 콘텐츠로 전환합니다."
        action={
          <Link className="inline-flex rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-teal-800" href="/source-items/new">
            BOOK 등록
          </Link>
        }
      />
      <Panel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left text-sm">
            <thead className="border-b border-line bg-muted text-xs uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-3">제목</th>
                <th className="px-5 py-3">타입</th>
                <th className="px-5 py-3">카테고리</th>
                <th className="px-5 py-3">출처</th>
                <th className="px-5 py-3">등록일</th>
                <th className="px-5 py-3">생성 콘텐츠</th>
                <th className="px-5 py-3">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {sources.map((source) => {
                const metadata = source.metadata as Record<string, unknown> | null;
                return (
                  <tr key={source.id}>
                    <td className="px-5 py-4">
                      <div className="font-medium">{source.title}</div>
                      <div className="mt-1 max-w-2xl text-xs text-neutral-500">{source.description}</div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge>{source.sourceType}</Badge>
                    </td>
                    <td className="px-5 py-4">{typeof metadata?.category === "string" ? metadata.category : "-"}</td>
                    <td className="px-5 py-4">{source.sourceUrl ?? "-"}</td>
                    <td className="px-5 py-4">{source.createdAt.toLocaleDateString("ko-KR")}</td>
                    <td className="px-5 py-4">{source._count.contentItems}</td>
                    <td className="px-5 py-4">
                      <Link className="text-sm font-medium text-brand hover:text-teal-800" href={`/source-items/${source.id}`}>
                        상세/수정
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
