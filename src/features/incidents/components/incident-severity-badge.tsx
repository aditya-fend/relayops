"use client";

import { AlertTriangle, AlertCircle, Info, CheckCircle } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import type { IncidentSeverity } from "@/features/incidents/types/incident";

type SeverityPresentation = {
  readonly label: string;
  readonly tone: StatusTone;
  readonly icon: React.ElementType;
};

const severityPresentation: Record<IncidentSeverity, SeverityPresentation> = {
  CRITICAL: { label: "Critical", tone: "critical", icon: AlertTriangle },
  HIGH: { label: "High", tone: "warning", icon: AlertCircle },
  MEDIUM: { label: "Medium", tone: "info", icon: Info },
  LOW: { label: "Low", tone: "neutral", icon: CheckCircle },
};

export function IncidentSeverityBadge({ severity }: { severity: IncidentSeverity }) {
  const { label, tone, icon: Icon } = severityPresentation[severity];

  return (
    <StatusBadge tone={tone} label={label} icon={Icon} />
  );
}