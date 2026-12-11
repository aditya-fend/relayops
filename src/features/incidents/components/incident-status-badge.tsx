"use client";

import { AlertTriangle, AlertCircle, CheckCircle, Loader2, CircleDashed, XCircle } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import type { IncidentStatus } from "@/features/incidents/types/incident";

type StatusPresentation = {
  readonly label: string;
  readonly tone: StatusTone;
  readonly icon: React.ElementType;
};

const statusPresentation: Record<IncidentStatus, StatusPresentation> = {
  OPEN: { label: "Open", tone: "critical", icon: AlertTriangle },
  ACKNOWLEDGED: { label: "Acknowledged", tone: "warning", icon: AlertCircle },
  INVESTIGATING: { label: "Investigating", tone: "info", icon: Loader2 },
  PENDING_APPROVAL: { label: "Pending approval", tone: "info", icon: CircleDashed },
  RESOLVED: { label: "Resolved", tone: "success", icon: CheckCircle },
  CLOSED: { label: "Closed", tone: "neutral", icon: XCircle },
};

export function IncidentStatusBadge({ status }: { status: IncidentStatus }) {
  const { label, tone, icon: Icon } = statusPresentation[status];

  return <StatusBadge tone={tone} label={label} icon={Icon} />;
}