import { db } from "@shorts/db";
import { PageHeader, Panel } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function WorkflowJobsPage() {
  const jobs = await db.workflowJob.findMany({ orderBy: { createdAt: "desc" }, take: 50 });

  return (
    <>
      <PageHeader title="Workflow Jobs" description="긴 작업의 타입, 상태, 에러를 추적합니다." />
      <Panel>
        <div className="divide-y divide-line">
          {jobs.length === 0 ? (
            <p className="px-5 py-6 text-sm text-neutral-500">아직 작업 이력이 없습니다.</p>
          ) : (
            jobs.map((job) => (
              <div key={job.id} className="px-5 py-4 text-sm">
                <div className="font-medium">
                  {job.type} · {job.status}
                </div>
                {job.error ? <div className="mt-1 text-red-600">{job.error}</div> : null}
              </div>
            ))
          )}
        </div>
      </Panel>
    </>
  );
}
