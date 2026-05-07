import { PageHeader, Panel } from "@/components/ui";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="provider 키, 저장소, 업로드 대상 설정을 관리합니다." />
      <Panel className="p-5 text-sm text-neutral-600">운영 설정은 기능 연동 시 추가합니다.</Panel>
    </>
  );
}
