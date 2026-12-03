"use client";

import { ActionStatus } from "@iae/shared-types";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { ActionFacetsDTO } from "@/lib/api";
import { cn } from "@/lib/utils";

export interface ActionFilterValues {
  service: string;
  category: string;
  status: string;
}

export function ActionFilters({
  query,
  onQueryChange,
  filters,
  onFilterChange,
  onClear,
  facets,
}: {
  query: string;
  onQueryChange: (q: string) => void;
  filters: ActionFilterValues;
  onFilterChange: (k: keyof ActionFilterValues, v: string) => void;
  onClear: () => void;
  facets: ActionFacetsDTO | undefined;
}) {
  const active = Boolean(query || filters.service || filters.category || filters.status);
  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-subtle-foreground" />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder='Describe what the agent needs to do, e.g. "track an order" or "refund"'
          aria-label="Search actions"
          className={cn(inputClass, "h-9 pl-8")}
        />
      </div>
      <div className="grid grid-cols-3 gap-2 lg:flex lg:w-auto">
        <Select
          aria-label="Service"
          className="lg:w-40"
          value={filters.service}
          onValueChange={(v) => onFilterChange("service", v)}
          options={[{ value: "", label: "All services" }, ...(facets?.services ?? []).map((s) => ({ value: s.slug, label: s.name }))]}
        />
        <Select
          aria-label="Category"
          className="lg:w-36"
          value={filters.category}
          onValueChange={(v) => onFilterChange("category", v)}
          options={[{ value: "", label: "All categories" }, ...(facets?.categories ?? []).map((c) => ({ value: c, label: c }))]}
        />
        <Select
          aria-label="Status"
          className="lg:w-32"
          value={filters.status}
          onValueChange={(v) => onFilterChange("status", v)}
          options={[{ value: "", label: "Any status" }, ...ActionStatus.options.map((s) => ({ value: s, label: s }))]}
        />
      </div>
      {active ? (
        <Button variant="ghost" size="sm" onClick={onClear}>
          <X />
          Clear
        </Button>
      ) : null}
    </div>
  );
}
