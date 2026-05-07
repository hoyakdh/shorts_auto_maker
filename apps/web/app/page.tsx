import { db } from "@shorts/db";
import { PageHeader, Panel, StatCard } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [contentCount, uploadReadyCount, failedJobCount, recentContent, recentJobs] = await Promise.all([
    db.contentItem.count(),
    db.contentItem.count({ where: { status: "UPLOAD_READY" } }),
    db.workflowJob.count({ where: { status: "FAILED" } }),
    db.contentItem.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { channelProfile: true, sourceItem: true },
    }),
    db.workflowJob.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="채널별 소스 등록, 대본 생성, 렌더링 준비 상태를 한눈에 보는 관리자 홈입니다."
      />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="전체 콘텐츠" value={contentCount} />
        <StatCard label="업로드 대기" value={uploadReadyCount} />
        <StatCard label="실패한 작업" value={failedJobCount} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel>
          <div className="border-b border-line px-5 py-4">
            <h2 className="text-base font-semibold">최근 콘텐츠</h2>
          </div>
          <div className="divide-y divide-line">
            {recentContent.length === 0 ? (
              <p className="px-5 py-6 text-sm text-neutral-500">아직 생성된 콘텐츠가 없습니다.</p>
            ) : (
              recentContent.map((item) => (
                <div key={item.id} className="px-5 py-4">
                  <div className="font-medium">{item.title}</div>
                  <div className="mt-1 text-sm text-neutral-500">
                    {item.channelProfile.name} · {item.sourceItem.sourceType} · {item.status}
                  </div>
                </div>
              ))
            )}
          </div>
        </Panel>
        <Panel>
          <div className="border-b border-line px-5 py-4">
            <h2 className="text-base font-semibold">최근 WorkflowJob</h2>
          </div>
          <div className="divide-y divide-line">
            {recentJobs.length === 0 ? (
              <p className="px-5 py-6 text-sm text-neutral-500">아직 실행된 작업이 없습니다.</p>
            ) : (
              recentJobs.map((job) => (
                <div key={job.id} className="px-5 py-4">
                  <div className="font-medium">{job.type}</div>
                  <div className="mt-1 text-sm text-neutral-500">{job.status}</div>
                </div>
              ))
            )}
          </div>
        </Panel>
      </div>
    </>
  );
}
