"use client";

import { useId, useState } from "react";

import { IncidentStatusBadge } from "@/features/incidents/components/incident-status-badge";
import {
  getAllowedIncidentTransitions,
  isAllowedIncidentTransition,
} from "@/features/incidents/queries/list-incidents";
import { syntheticIncidents } from "@/features/incidents/server/synthetic-incidents";
import { formatDateTime } from "@/lib/format";
import type { Incident, IncidentStatus } from "@/features/incidents/types/incident";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const STATUS_LABELS: Record<IncidentStatus, string> = {
  OPEN: "Open",
  ACKNOWLEDGED: "Acknowledged",
  INVESTIGATING: "Investigating",
  PENDING_APPROVAL: "Pending approval",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
};

type Feedback = { type: "success" | "error"; message: string } | null;
type DemoNote = { id: string; text: string };

const OWNER_OPTIONS = Array.from(
  new Set(
    syntheticIncidents
      .map((item) => item.ownerId)
      .filter((value): value is string => typeof value === "string" && value.length > 0),
  ),
).sort();

const NOTE_MIN_LENGTH = 3;
const NOTE_MAX_LENGTH = 500;

export function IncidentWorkflowPanel({ incident }: { incident: Incident }) {
  const [currentStatus, setCurrentStatus] = useState<IncidentStatus>(incident.status);
  const [currentResolvedAt, setCurrentResolvedAt] = useState<string | null>(incident.resolvedAt);
  const [currentUpdatedAt, setCurrentUpdatedAt] = useState<string>(incident.updatedAt);
  const [selectedNext, setSelectedNext] = useState<IncidentStatus | "">("");
  const [feedback, setFeedback] = useState<Feedback>(null);

  // Local demo state (isolated per incident; reset on remount/full reload).
  const [activeIncidentId, setActiveIncidentId] = useState(incident.id);
  const [currentOwnerId, setCurrentOwnerId] = useState<string | null>(incident.ownerId);
  const [selectedOwnerId, setSelectedOwnerId] = useState<string>(incident.ownerId ?? "");
  const [ownerFeedback, setOwnerFeedback] = useState<Feedback>(null);
  const [notes, setNotes] = useState<readonly DemoNote[]>([]);
  const [noteDraft, setNoteDraft] = useState("");
  const [noteError, setNoteError] = useState<string | null>(null);
  const [noteFeedback, setNoteFeedback] = useState<string | null>(null);

  // Ensure local demo state does not leak if React preserves component state across incident navigations.
  if (activeIncidentId !== incident.id) {
    setActiveIncidentId(incident.id);
    setCurrentStatus(incident.status);
    setCurrentResolvedAt(incident.resolvedAt);
    setCurrentUpdatedAt(incident.updatedAt);
    setSelectedNext("");
    setFeedback(null);
    setCurrentOwnerId(incident.ownerId);
    setSelectedOwnerId(incident.ownerId ?? "");
    setOwnerFeedback(null);
    setNotes([]);
    setNoteDraft("");
    setNoteError(null);
    setNoteFeedback(null);
  }

  const selectId = useId();
  const feedbackId = useId();
  const ownerSelectId = useId();
  const ownerFeedbackId = useId();
  const noteInputId = useId();
  const noteErrorId = useId();
  const noteFeedbackId = useId();

  const allowedTransitions = getAllowedIncidentTransitions(currentStatus);

  function handleUpdate() {
    if (!selectedNext) {
      setFeedback({ type: "error", message: "Select a next status before updating." });
      return;
    }

    // Defensive validation: never trust UI-only constraints.
    if (!isAllowedIncidentTransition(currentStatus, selectedNext)) {
      setFeedback({
        type: "error",
        message: `Transition from ${STATUS_LABELS[currentStatus]} to ${STATUS_LABELS[selectedNext]} is not allowed.`,
      });
      return;
    }

    const now = new Date().toISOString();
    const nextStatus = selectedNext;

    // Timestamp rules (approved):
    // - Any -> RESOLVED: set resolvedAt to transition timestamp
    // - RESOLVED -> INVESTIGATING: clear resolvedAt
    // - RESOLVED -> CLOSED: preserve resolvedAt
    // - Any other: preserve resolvedAt
    // - Always update updatedAt to transition timestamp
    let nextResolvedAt = currentResolvedAt;
    if (nextStatus === "RESOLVED") {
      nextResolvedAt = now;
    } else if (currentStatus === "RESOLVED" && nextStatus === "INVESTIGATING") {
      nextResolvedAt = null;
    } else if (currentStatus === "RESOLVED" && nextStatus === "CLOSED") {
      nextResolvedAt = currentResolvedAt;
    }

    setCurrentStatus(nextStatus);
    setCurrentResolvedAt(nextResolvedAt);
    setCurrentUpdatedAt(now);
    setSelectedNext("");
    setFeedback({
      type: "success",
      message: `Status updated to ${STATUS_LABELS[nextStatus]}. Local demo state only.`,
    });
  }

  function handleOwnerSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextOwnerId = selectedOwnerId === "" ? null : selectedOwnerId;

    // Defensive validation against unexpected values.
    if (nextOwnerId !== null && !OWNER_OPTIONS.includes(nextOwnerId)) {
      setOwnerFeedback({ type: "error", message: "Select a valid owner option." });
      return;
    }

    setCurrentOwnerId(nextOwnerId);
    setOwnerFeedback({
      type: "success",
      message:
        nextOwnerId === null
          ? "Owner cleared (Unassigned). Local demo state only."
          : `Owner assigned to ${nextOwnerId}. Local demo state only.`,
    });
  }

  function handleNoteSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = noteDraft.trim();

    if (trimmed.length === 0) {
      setNoteError("Enter a note before adding it.");
      setNoteFeedback(null);
      return;
    }
    if (trimmed.length < NOTE_MIN_LENGTH) {
      setNoteError(`Note must be at least ${NOTE_MIN_LENGTH} characters.`);
      setNoteFeedback(null);
      return;
    }
    if (trimmed.length > NOTE_MAX_LENGTH) {
      setNoteError(`Note must be ${NOTE_MAX_LENGTH} characters or fewer.`);
      setNoteFeedback(null);
      return;
    }

    const nextNote: DemoNote = {
      id: `note-${Date.now()}-${notes.length}`,
      text: trimmed,
    };

    setNotes((prev) => [...prev, nextNote]);
    setNoteDraft("");
    setNoteError(null);
    setNoteFeedback("Note added. Local demo state only.");
  }

  return (
    <section
      aria-labelledby={`${selectId}-heading`}
      className="rounded-xl border border-border bg-card p-4 md:p-6"
    >
      <div className="flex flex-col gap-6">
        <div>
          <h2 id={`${selectId}-heading`} className="text-base font-semibold text-foreground">
            Workflow (Synthetic Demo)
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Changes are local to this page and reset after refresh or navigation. No data is
            saved, authorized, or recorded in an audit trail.
          </p>
        </div>

        <dl className="grid gap-x-4 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Current status</dt>
            <dd className="mt-1">
              <IncidentStatusBadge status={currentStatus} />
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Current owner (local demo)</dt>
            <dd className="mt-1 text-foreground">
              {currentOwnerId ?? "Unassigned"}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Updated (UTC)</dt>
            <dd className="mt-1 text-foreground tabular-nums">
              <time dateTime={currentUpdatedAt}>{formatDateTime(currentUpdatedAt)}</time>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Resolved (UTC)</dt>
            <dd className="mt-1 text-foreground tabular-nums">
              {currentResolvedAt ? (
                <time dateTime={currentResolvedAt}>{formatDateTime(currentResolvedAt)}</time>
              ) : (
                "—"
              )}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-3 border-t border-border pt-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Status transition</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Update status using the existing synthetic demo rules.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1 sm:max-w-xs">
              <label htmlFor={selectId} className="block text-sm font-medium text-foreground">
                Next status
              </label>
              <select
                id={selectId}
                value={selectedNext}
                onChange={(e) => {
                  setSelectedNext(e.target.value as IncidentStatus | "");
                  if (feedback?.type === "error") setFeedback(null);
                }}
                disabled={allowedTransitions.length === 0}
                className="mt-1 h-9 w-full rounded-lg border border-input bg-card px-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <option value="">
                  {allowedTransitions.length === 0 ? "No transitions available" : "Select next status..."}
                </option>
                {allowedTransitions.map((status) => (
                  <option key={status} value={status}>
                    {STATUS_LABELS[status]}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleUpdate}
              disabled={allowedTransitions.length === 0 || selectedNext === ""}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Update status
            </button>
          </div>

          {allowedTransitions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              This incident is closed. No further transitions are available in this demo.
            </p>
          ) : null}

          <div id={feedbackId} aria-live="polite" aria-atomic="true" className="min-h-5">
            {feedback ? (
              <p
                className={feedback.type === "error" ? "text-sm text-destructive" : "text-sm text-status-success"}
                role={feedback.type === "error" ? "alert" : "status"}
              >
                {feedback.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <h3 className="text-sm font-semibold text-foreground">Owner assignment — synthetic demo</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Assign an owner locally for this demo view. No real user is notified and no data is saved.
          </p>
          <form onSubmit={handleOwnerSubmit} className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1 sm:max-w-xs">
              <Label htmlFor={ownerSelectId}>Owner</Label>
              <select
                id={ownerSelectId}
                value={selectedOwnerId}
                onChange={(e) => {
                  setSelectedOwnerId(e.target.value);
                  if (ownerFeedback?.type === "error") setOwnerFeedback(null);
                }}
                className="mt-1 h-9 w-full rounded-lg border border-input bg-card px-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <option value="">Unassigned</option>
                {OWNER_OPTIONS.map((ownerId) => (
                  <option key={ownerId} value={ownerId}>
                    {ownerId}
                  </option>
                ))}
              </select>
            </div>
            <Button type="submit" variant="outline">
              Assign owner
            </Button>
          </form>
          <div id={ownerFeedbackId} aria-live="polite" aria-atomic="true" className="mt-2 min-h-5">
            {ownerFeedback ? (
              <p
                className={ownerFeedback.type === "error" ? "text-sm text-destructive" : "text-sm text-status-success"}
                role={ownerFeedback.type === "error" ? "alert" : "status"}
              >
                {ownerFeedback.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <h3 className="text-sm font-semibold text-foreground">Demo investigation notes — local only</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Add a temporary note for this incident view. Notes are not saved, not shared, and reset on refresh or navigation.
          </p>
          <form onSubmit={handleNoteSubmit} className="mt-3 space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor={noteInputId}>Investigation note</Label>
              <textarea
                id={noteInputId}
                value={noteDraft}
                onChange={(e) => {
                  setNoteDraft(e.target.value);
                  if (noteError) setNoteError(null);
                  if (noteFeedback) setNoteFeedback(null);
                }}
                rows={4}
                maxLength={NOTE_MAX_LENGTH}
                aria-invalid={noteError ? true : undefined}
                aria-describedby={noteError ? noteErrorId : undefined}
                placeholder="Describe the next check, observation, or handoff note..."
                className="w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground">
                  {NOTE_MIN_LENGTH}-{NOTE_MAX_LENGTH} characters after trimming.
                </p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {noteDraft.length}/{NOTE_MAX_LENGTH}
                </p>
              </div>
              <div id={noteErrorId} aria-live="polite" aria-atomic="true" className="min-h-5">
                {noteError ? (
                  <p className="text-sm text-destructive" role="alert">
                    {noteError}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button type="submit">Add note</Button>
              <div id={noteFeedbackId} aria-live="polite" aria-atomic="true" className="min-h-5">
                {noteFeedback ? (
                  <p className="text-sm text-status-success" role="status">
                    {noteFeedback}
                  </p>
                ) : null}
              </div>
            </div>
          </form>

          <div className="mt-4">
            <p className="text-sm font-medium text-foreground">Notes in this view</p>
            {notes.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">No demo notes added yet.</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {notes.map((note, index) => (
                  <li key={note.id} className="rounded-lg border border-border bg-muted/20 px-3 py-2">
                    <p className="text-xs font-medium text-muted-foreground">Note {index + 1}</p>
                    <p className="mt-1 text-sm whitespace-pre-wrap text-foreground">{note.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
