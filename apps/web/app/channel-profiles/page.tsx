import Link from "next/link";
import { db } from "@shorts/db";
import { Badge, PageHeader, Panel } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function ChannelProfilesPage() {
  const profiles = await db.channelProfile.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <PageHeader
        title="Channel Profiles"
        description="운영 채널별 콘텐츠 타입, 톤, 기본 카테고리, 목표 길이를 관리합니다."
        action={
          <Link className="inline-flex rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-teal-800" href="/channel-profiles/new">
            채널 생성
          </Link>
        }
      />
      <Panel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead className="border-b border-line bg-muted text-xs uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-3">채널명</th>
                <th className="px-5 py-3">콘텐츠 타입</th>
                <th className="px-5 py-3">기본 카테고리</th>
                <th className="px-5 py-3">톤</th>
                <th className="px-5 py-3">목표 길이</th>
                <th className="px-5 py-3">상태</th>
                <th className="px-5 py-3">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {profiles.map((profile) => (
                <tr key={profile.id}>
                  <td className="px-5 py-4">
                    <div className="font-medium">{profile.name}</div>
                    <div className="mt-1 text-xs text-neutral-500">{profile.description}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {profile.contentTypes.map((type) => (
                        <Badge key={type}>{type}</Badge>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-neutral-600">{profile.defaultCategories.join(", ")}</td>
                  <td className="px-5 py-4">{profile.tone}</td>
                  <td className="px-5 py-4">{profile.targetDurationSec}초</td>
                  <td className="px-5 py-4">{profile.isActive ? "활성" : "비활성"}</td>
                  <td className="px-5 py-4">
                    <Link className="text-sm font-medium text-brand hover:text-teal-800" href={`/channel-profiles/${profile.id}`}>
                      상세/수정
                    </Link>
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
