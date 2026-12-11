"use client";

import { ArrowDown, ArrowUp, Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShipmentsTable } from "@/features/shipments/components/shipments-table";
import {
  DEFAULT_SHIPMENT_QUERY_PARAMS,
  filterAndSortShipments,
  getRouteOptions,
  parseShipmentQueryParams,
  type ShipmentQueryParams,
  type ShipmentSortField,
} from "@/features/shipments/queries/list-shipments";
import type { Shipment, ShipmentStatus } from "@/features/shipments/types/shipment";
import { cn } from "@/lib/utils";

const SEARCH_DEBOUNCE_MS = 250;

const STATUS_OPTIONS: readonly { value: ShipmentStatus; label: string }[] = [
  { value: "PLANNED", label: "Planned" },
  { value: "IN_TRANSIT", label: "In transit" },
  { value: "ARRIVED", label: "Arrived" },
  { value: "DELIVERED", label: "Delivered" },
  { value: "ON_HOLD", label: "On hold" },
  { value: "CANCELLED", label: "Cancelled" },
];

const SELECT_CLASSES =
  "h-8 rounded-lg border border-input bg-card px-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

function buildShipmentSearchString(
  currentSearchParams: URLSearchParams,
  next: ShipmentQueryParams,
): string {
  const params = new URLSearchParams(currentSearchParams.toString());

  const trimmedQ = next.q.trim();
  if (trimmedQ) {
    params.set("q", trimmedQ);
  } else {
    params.delete("q");
  }

  if (next.status) {
    params.set("status", next.status);
  } else {
    params.delete("status");
  }

  if (next.route) {
    params.set("route", next.route);
  } else {
    params.delete("route");
  }

  if (next.sort !== DEFAULT_SHIPMENT_QUERY_PARAMS.sort) {
    params.set("sort", next.sort);
  } else {
    params.delete("sort");
  }

  if (next.order !== DEFAULT_SHIPMENT_QUERY_PARAMS.order) {
    params.set("order", next.order);
  } else {
    params.delete("order");
  }

  return params.toString();
}

export function ShipmentsView({
  shipments,
  total,
}: {
  shipments: readonly Shipment[];
  total: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchInputId = useId();
  const statusSelectId = useId();
  const routeSelectId = useId();
  const sortSelectId = useId();

  const routeOptions = useMemo(() => getRouteOptions(shipments), [shipments]);
  const validRouteValues = useMemo(
    () => new Set(routeOptions.map((option) => option.value)),
    [routeOptions],
  );

  const urlParams = useMemo(
    () => parseShipmentQueryParams(searchParams, validRouteValues),
    [searchParams, validRouteValues],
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

  // Cancel any pending debounce timer when URL `q` changes (e.g. Back/Forward)
  // so stale timers cannot overwrite newer URL state.
  useEffect(() => {
    cancelPendingSearch();
  }, [urlParams.q]);

  // Clean up pending debounce timer on unmount.
  useEffect(() => {
    return () => cancelPendingSearch();
  }, []);

  function navigateWithParams(
    next: ShipmentQueryParams,
    mode: "push" | "replace",
  ) {
    const queryString = buildShipmentSearchString(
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

  function handleStatusChange(nextStatus: string) {
    cancelPendingSearch();
    navigateWithParams(
      {
        ...urlParams,
        q: searchText,
        status: nextStatus as ShipmentStatus | "",
      },
      "push",
    );
  }

  function handleRouteChange(nextRoute: string) {
    cancelPendingSearch();
    navigateWithParams(
      {
        ...urlParams,
        q: searchText,
        route: nextRoute,
      },
      "push",
    );
  }

  function handleSortChange(nextSort: ShipmentSortField) {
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
    navigateWithParams(DEFAULT_SHIPMENT_QUERY_PARAMS, "push");
  }

  const filteredShipments = useMemo(
    () => filterAndSortShipments(shipments, urlParams),
    [shipments, urlParams],
  );

  const hasActiveFilters =
    urlParams.q !== "" ||
    urlParams.status !== "" ||
    urlParams.route !== "" ||
    urlParams.sort !== DEFAULT_SHIPMENT_QUERY_PARAMS.sort ||
    urlParams.order !== DEFAULT_SHIPMENT_QUERY_PARAMS.order;

  const isFiltered =
    urlParams.q !== "" || urlParams.status !== "" || urlParams.route !== "";

  // Compute returnTo for detail page navigation: current list URL without any existing returnTo
  const query = searchParams.toString();
  const returnTo = query ? `${pathname}?${query}` : pathname;

  return (
    <div className="flex flex-col gap-4">
      <div
        role="region"
        aria-label="Shipment filters and sorting"
        className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 lg:flex-row lg:flex-wrap lg:items-center"
      >
        {/* Search */}
        <div className="relative min-w-0 flex-1 lg:min-w-60">
          <Label htmlFor={searchInputId} className="sr-only">
            Search shipments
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
            placeholder="Search reference, product, or route..."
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
            <Label htmlFor={routeSelectId} className="sr-only">
              Filter by route
            </Label>
            <select
              id={routeSelectId}
              value={urlParams.route}
              onChange={(event) => handleRouteChange(event.target.value)}
              className={cn(SELECT_CLASSES, "w-full sm:w-auto")}
            >
              <option value="">All routes</option>
              {routeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <Label htmlFor={sortSelectId} className="sr-only">
              Sort shipments by
            </Label>
            <select
              id={sortSelectId}
              value={urlParams.sort}
              onChange={(event) =>
                handleSortChange(event.target.value as ShipmentSortField)
              }
              className={SELECT_CLASSES}
            >
              <option value="eta">Sort: ETA</option>
              <option value="reference">Sort: Reference</option>
              <option value="status">Sort: Status</option>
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

      <ShipmentsTable
        shipments={filteredShipments}
        total={total}
        hasActiveFilters={isFiltered}
        onClearFilters={handleClearAll}
        returnTo={returnTo}
      />
    </div>
  );
}
