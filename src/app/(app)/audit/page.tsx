import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { AuditTimeline } from "@/features/audit/components/audit-timeline";

export const metadata: Metadata = {
  title: "Audit Log",
};

export default function AuditPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Audit Log"
        description="Chronological record of operational decisions and state changes."
      />
      <AuditTimeline />
    </div>
  );
}
