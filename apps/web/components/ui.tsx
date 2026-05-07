import { clsx } from "clsx";
import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal text-ink">{title}</h1>
        {description ? <p className="mt-1 max-w-3xl text-sm text-neutral-600">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={clsx("rounded-md border border-line bg-panel", className)}>{children}</section>;
}

export function StatCard({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-md border border-line bg-panel p-5">
      <div className="text-sm text-neutral-500">{label}</div>
      <div className="mt-3 text-3xl font-semibold text-ink">{value}</div>
    </div>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="inline-flex rounded-md bg-muted px-2 py-1 text-xs font-medium text-neutral-700">{children}</span>;
}

export function PrimaryButton({ children, type = "submit" }: { children: ReactNode; type?: "button" | "submit" }) {
  return (
    <button type={type} className="inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-teal-800">
      {children}
    </button>
  );
}
