"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CircleAlert, ClipboardList, Package, UserRound, type LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SYNTHETIC_AUDIT_EVENTS } from "@/features/audit/data/synthetic-audit-events";
import type { AuditEvent, AuditEventType } from "@/features/audit/types/audit-event";
import { formatDateTime } from "@/lib/format";

const EVENT_TYPE_LABELS: Record<AuditEventType, string> = {
  SHIPMENT_STATUS_CHANGED: "Shipment status",
  INCIDENT_ACKNOWLEDGED: "Incident acknowledged",
  INCIDENT_ASSIGNED: "Incident assigned",
  INVESTIGATION_NOTE_ADDED: "Investigation note",
  INCIDENT_STATUS_CHANGED: "Incident status",
};

const EVENT_TYPE_ICONS: Record<AuditEventType, LucideIcon> = {
  SHIPMENT_STATUS_CHANGED: Package,
  INCIDENT_ACKNOWLEDGED: CircleAlert,
  INCIDENT_ASSIGNED: UserRound,
  INVESTIGATION_NOTE_ADDED: ClipboardList,
  INCIDENT_STATUS_CHANGED: CircleAlert,
};

const FILTER_OPTIONS: Array<{ value: "ALL" | AuditEventType; label: string }> = [
  { value: "ALL", label: "All events" },
  { value: "SHIPMENT_STATUS_CHANGED", label: "Shipment status" },
  { value: "INCIDENT_ACKNOWLEDGED", label: "Incident acknowledged" },
  { value: "INCIDENT_ASSIGNED", label: "Incident assigned" },
  { value: "INVESTIGATION_NOTE_ADDED", label: "Investigation notes" },
  { value: "INCIDENT_STATUS_CHANGED", label: "Incident status" },
];

function entityHref(event: AuditEvent): string {
  return event.entityType === "SHIPMENT"
    ? `/shipments/${event.entityId}`
    : `/incidents/${event.entityId}`;
}

function formatValue(value: string | undefined): string | null {
  if (!value) return null;
  return value.replace(/_/g, " ");
}

export function AuditTimeline() {
  const [selectedType, setSelectedType] = useState<"ALL" | AuditEventType>("ALL");

  const sortedEvents = useMemo(() => {
    return [...SYNTHETIC_AUDIT_EVENTS].sort(
      (a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt),
    );
  }, []);

  const filteredEvents = useMemo(() => {
    if (selectedType === "ALL") return sortedEvents;
    return sortedEvents.filter((event) => event.eventType === selectedType);
  }, [selectedType, sortedEvents]);

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
        <p>
          <span className="font-medium text-foreground">Synthetic demo events:</span>{" "}
          illustrative data, not persisted audit records. These entries are not real operational history and are not generated from live workflow actions.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 flex-1 sm:max-w-xs">
          <label htmlFor="audit-event-type" className="block text-sm font-medium text-foreground">
            Event category
          </label>
          <select
            id="audit-event-type"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as "ALL" | AuditEventType)}
            className="mt-1 h-9 w-full rounded-lg border border-input bg-card px-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {FILTER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground tabular-nums">{filteredEvents.length}</span> of{" "}
          <span className="font-medium text-foreground tabular-nums">{sortedEvents.length}</span> events
        </p>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-6">
          <p className="text-sm font-medium text-foreground">No events match this category.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Select a different category or show all synthetic demo events.
          </p>
          <div className="mt-4">
            <Button type="button" variant="outline" size="sm" onClick={() => setSelectedType("ALL")}>
              Show all events
            </Button>
          </div>
        </div>
      ) : (
        <ol className="flex flex-col gap-4" aria-label="Synthetic audit timeline">
          {filteredEvents.map((event) => {
            const Icon = EVENT_TYPE_ICONS[event.eventType];
            const previous = formatValue(event.previousValue);
            const next = formatValue(event.newValue);
            return (
              <li key={event.id} className="relative rounded-xl border border-border bg-card p-4 md:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted/40 text-muted-foreground">
                      <Icon aria-hidden="true" className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-foreground">{event.summary}</p>
                        <Badge variant="outline">{EVENT_TYPE_LABELS[event.eventType]}</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                  <p className="shrink-0 text-xs text-muted-foreground tabular-nums sm:pt-1">
                    <time dateTime={event.occurredAt}>{formatDateTime(event.occurredAt)}</time>
                    <span className="sr-only"> UTC</span>
                  </p>
                </div>

                <dl className="mt-4 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <dt className="text-muted-foreground">Actor</dt>
                    <dd className="mt-0.5 text-foreground">{event.actorLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Related {event.entityType === "SHIPMENT" ? "shipment" : "incident"}</dt>
                    <dd className="mt-0.5">
                      <Link
                        href={entityHref(event)}
                        className="font-medium text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                      >
                        {event.entityReference}
                      </Link>
                    </dd>
                  </div>
                  {(previous || next) ? (
                    <div>
                      <dt className="text-muted-foreground">Change</dt>
                      <dd className="mt-0.5 text-foreground">
                        <span>{previous ?? "—"}</span>
                        <span aria-hidden="true" className="px-2 text-muted-foreground">→</span>
                        <span className="sr-only"> to </span>
                        <span>{next ?? "—"}</span>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
