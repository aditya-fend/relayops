import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type StatusTone =
  | "critical"
  | "warning"
  | "success"
  | "info"
  | "neutral";

/**
 * Tone-to-token mapping. The visible dot is decorative while the label carries
 * the meaning, so status is never communicated by colour alone.
 */
const toneClasses: Record<StatusTone, { badge: string; dot: string }> = {
  critical: {
    badge: "border-status-critical/30 bg-status-critical-soft text-status-critical",
    dot: "bg-status-critical",
  },
  warning: {
    badge: "border-status-warning/30 bg-status-warning-soft text-status-warning",
    dot: "bg-status-warning",
  },
  success: {
    badge: "border-status-success/30 bg-status-success-soft text-status-success",
    dot: "bg-status-success",
  },
  info: {
    badge: "border-status-info/30 bg-status-info-soft text-status-info",
    dot: "bg-status-info",
  },
  neutral: {
    badge: "border-status-neutral/25 bg-status-neutral-soft text-status-neutral",
    dot: "bg-status-neutral",
  },
};

export function StatusBadge({
  tone,
  label,
  icon: Icon,
  className,
}: {
  tone: StatusTone;
  label: string;
  icon?: React.ElementType;
  className?: string;
}) {
  const classes = toneClasses[tone];

  return (
    <Badge
      variant="outline"
      className={cn("gap-1.5 font-medium", classes.badge, className)}
    >
      {Icon ? (
        <Icon aria-hidden="true" className="size-3 shrink-0" />
      ) : (
        <span
          aria-hidden="true"
          className={cn("size-1.5 shrink-0 rounded-full", classes.dot)}
        />
      )}
      {label}
    </Badge>
  );
}
