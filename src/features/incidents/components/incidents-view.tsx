"use client";

import { ArrowDown, ArrowUp, Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IncidentsTable } from "@/features/incidents/components/incidents-table";
import {
  DEFAULT_INCIDENT_QUERY_PARAMS,
  filterAndSortIncidents,
  getIncidentTypeOptions,
  parseIncidentQueryParams,
  type IncidentQueryParams,
  type IncidentSortField,
} from "@/features/incidents/queries/list-incidents";
import type { Incident, IncidentSeverity, IncidentStatus } from "@/features/incidents/types/incident";
import { cn } from "@/lib/utils";
import { getSlaPresentation } from "@/features/incidents/queries/list-incidents";

const SEARCH_DEBOUNCE_MS = 250;

const SEVERITY_OPTIONS: readonly { value: IncidentSeverity; label: string }[] = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "CRITICAL", label: "Critical" },
];

const STATUS_OPTIONS: readonly { value: IncidentStatus; label: string }[] = [
  { value: "OPEN", label: "Open" },
  { value: "ACKNOWLEDGED", label: "Acknowledged" },
  { value: "INVESTIGATING", label: "Investigating" },
  { value: "PENDING_APPROVAL", label: "Pending approval" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "CLOSED", label: "Closed" },
];

const SELECT_CLASSES =
  "h-8 rounded-lg border border-input bg-card px-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

function buildIncidentSearchString(
  currentSearchParams: URLSearchParams,
  next: IncidentQueryParams,
): string {
  const params = new URLSearchParams(currentSearchParams.toString());

  const trimmedQ = next.q.trim();
  if (trimmedQ) {
    params.set("q", trimmedQ);
  } else {
    params.delete("q");
  }

  if (next.severity) {
    params.set("severity", next.severity);
  } else {
    params.delete("severity");
  }

  if (next.status) {
    params.set("status", next.status);
  } else {
    params.delete("status");
  }

  if (next.type) {
    params.set("type", next.type);
  } else {
    params.delete("type");
  }

  if (next.sort !== DEFAULT_INCIDENT_QUERY_PARAMS.sort) {
    params.set("sort", next.sort);
  } else {
    params.delete("sort");
  }

  if (next.order !== DEFAULT_INCIDENT_QUERY_PARAMS.order) {
    params.set("order", next.order);
  } else {
    params.delete("order");
  }

  return params.toString();
}

export function IncidentsView({
  incidents,
  total,
}: {
  incidents: readonly Incident[];
  total: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchInputId = useId();
  const severitySelectId = useId();
  const statusSelectId = useId();
  const typeSelectId = useId();
  const sortSelectId = useId();

  const typeOptions = useMemo(() => getIncidentTypeOptions(incidents), [incidents]);
  const validTypeValues = useMemo(
    () => new Set(typeOptions.map((option) => option.value)),
    [typeOptions],
  );

  const urlParams = useMemo(
    () => parseIncidentQueryParams(searchParams),
    [searchParams],
  );

  const [searchText, setSearchText] = useState(urlParams.q);
  const [prevUrlQ, setPrevUrlQ] = useState(urlParams.q);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (prevUrlQ !== urlParams.q) {
    setPrevUrlQ(urlParams.q);
    setSearchText(urlParams.q);
  }

  function cancelPendingSearch() {
    if (debounceTimerRef.current !== null) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  }

  useEffect(() => {
    cancelPendingSearch();
  }, [urlParams.q]);

  useEffect(() => {
    return () => cancelPendingSearch();
  }, []);

  function navigateWithParams(
    next: IncidentQueryParams,
    mode: "push" | "replace",
  ) {
    const queryString = buildIncidentSearchString(
      new URLSearchParams(searchParams.toString()),
      next,
    );
    const target = queryString ? `${pathname}?${queryString}` : pathname;

    if (mode === "replace") {
      router.replace(target, { scroll: false });
    } else {
      router.push(target, { scroll: false });
    }
  }

  function handleSearchChange(value: string) {
    setSearchText(value);
    cancelPendingSearch();

    if (value.trim() === "") {
      navigateWithParams({ ...urlParams, q: "" }, "replace");
      return;
    }

    debounceTimerRef.current = setTimeout(() => {
      debounceTimerRef.current = null;
      navigateWithParams({ ...urlParams, q: value }, "replace");
    }, SEARCH_DEBOUNCE_MS);
  }

  function handleClearSearch() {
    cancelPendingSearch();
    setSearchText("");
    navigateWithParams({ ...urlParams, q: "" }, "push");
  }

  function handleSeverityChange(nextSeverity: string) {
    cancelPendingSearch();
    navigateWithParams(
      {
        ...urlParams,
        q: searchText,
        severity: nextSeverity as IncidentSeverity | "",
      },
      "push",
    );
  }

  function handleStatusChange(nextStatus: string) {
    cancelPendingSearch();
    navigateWithParams(
      {
        ...urlParams,
        q: searchText,
        status: nextStatus as IncidentStatus | "",
      },
      "push",
    );
  }

  function handleTypeChange(nextType: string) {
    cancelPendingSearch();
    navigateWithParams(
      {
        ...urlParams,
        q: searchText,
        type: validTypeValues.has(nextType) ? nextType : "",
      },
      "push",
    );
  }

  function handleSortChange(nextSort: IncidentSortField) {
    cancelPendingSearch();
    navigateWithParams(
      {
        ...urlParams,
        q: searchText,
        sort: nextSort,
      },
      "push",
    );
  }

  function handleToggleOrder() {
    cancelPendingSearch();
    navigateWithParams(
      {
        ...urlParams,
        q: searchText,
        order: urlParams.order === "asc" ? "desc" : "asc",
      },
      "push",
    );
  }

  function handleClearAll() {
    cancelPendingSearch();
    setSearchText("");
    navigateWithParams(DEFAULT_INCIDENT_QUERY_PARAMS, "push");
  }

  const filteredIncidents = useMemo(
    () => filterAndSortIncidents(incidents, urlParams),
    [incidents, urlParams],
  );

  const slaPresentations = useMemo(
    () => filteredIncidents.map((incident) => getSlaPresentation(incident.dueAt)),
    [filteredIncidents],
  );

  const hasActiveFilters =
    urlParams.q !== "" ||
    urlParams.severity !== "" ||
    urlParams.status !== "" ||
    urlParams.type !== "" ||
    urlParams.sort !== DEFAULT_INCIDENT_QUERY_PARAMS.sort ||
    urlParams.order !== DEFAULT_INCIDENT_QUERY_PARAMS.order;

  const isFiltered =
    urlParams.q !== "" || urlParams.severity !== "" || urlParams.status !== "" || urlParams.type !== "";

  // Build returnTo URL from current pathname and search state
  const returnTo = useMemo(() => {
    const search = searchParams.toString();
    return search ? `${pathname}?${search}` : pathname;
  }, [pathname, searchParams]);

  return (
    <div className="flex flex-col gap-4">
      <div
        role="region"
        aria-label="Incident filters and sorting"
        className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 lg:flex-row lg:flex-wrap lg:items-center"
      >
        {/* Search */}
        <div className="relative min-w-0 flex-1 lg:min-w-60">
          <Label htmlFor={searchInputId} className="sr-only">
            Search incidents
          </Label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id={searchInputId}
            type="search"
            value={searchText}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search reference, type, summary, or shipment..."
            className={cn("pl-8", searchText ? "pr-8" : "")}
          />
          {searchText ? (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="absolute top-1/2 right-1.5 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <X aria-hidden="true" className="size-3.5" />
            </button>
          ) : null}
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="min-w-0 flex-1 sm:flex-initial">
            <Label htmlFor={severitySelectId} className="sr-only">
              Filter by severity
            </Label>
            <select
              id={severitySelectId}
              value={urlParams.severity}
              onChange={(event) => handleSeverityChange(event.target.value)}
              className={cn(SELECT_CLASSES, "w-full sm:w-auto")}
            >
              <option value="">All severities</option>
              {SEVERITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0 flex-1 sm:flex-initial">
            <Label htmlFor={statusSelectId} className="sr-only">
              Filter by status
            </Label>
            <select
              id={statusSelectId}
              value={urlParams.status}
              onChange={(event) => handleStatusChange(event.target.value)}
              className={cn(SELECT_CLASSES, "w-full sm:w-auto")}
            >
              <option value="">All statuses</option>
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0 flex-1 sm:flex-initial">
            <Label htmlFor={typeSelectId} className="sr-only">
              Filter by type
            </Label>
            <select
              id={typeSelectId}
              value={urlParams.type}
              onChange={(event) => handleTypeChange(event.target.value)}
              className={cn(SELECT_CLASSES, "w-full sm:w-auto")}
            >
              <option value="">All types</option>
              {typeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <Label htmlFor={sortSelectId} className="sr-only">
              Sort incidents by
            </Label>
            <select
              id={sortSelectId}
              value={urlParams.sort}
              onChange={(event) =>
                handleSortChange(event.target.value as IncidentSortField)
              }
              className={SELECT_CLASSES}
            >
              <option value="reference">Sort: Reference</option>
              <option value="severity">Sort: Severity</option>
              <option value="type">Sort: Type</option>
              <option value="shipment">Sort: Shipment</option>
              <option value="status">Sort: Status</option>
              <option value="age">Sort: Age</option>
              <option value="dueAt">Sort: Due date</option>
            </select>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleToggleOrder}
              aria-label={
                urlParams.order === "asc"
                  ? "Sort direction: Ascending. Activate to sort descending."
                  : "Sort direction: Descending. Activate to sort ascending."
              }
            >
              {urlParams.order === "asc" ? (
                <>
                  <ArrowUp aria-hidden="true" data-icon="inline-start" />
                  Asc
                </>
              ) : (
                <>
                  <ArrowDown aria-hidden="true" data-icon="inline-start" />
                  Desc
                </>
              )}
            </Button>
          </div>

          {hasActiveFilters ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
            >
              Clear filters
            </Button>
          ) : null}
        </div>
      </div>

      <IncidentsTable
        incidents={filteredIncidents}
        total={total}
        slaPresentations={slaPresentations}
        hasActiveFilters={isFiltered}
        onClearFilters={handleClearAll}
        returnTo={returnTo}
      />
    </div>
  );
}