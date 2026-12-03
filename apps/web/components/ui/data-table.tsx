"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "./misc";

export interface Column<T> {
  id: string;
  header: React.ReactNode;
  cell: (row: T, index: number) => React.ReactNode;
  /** Return a sortable primitive to enable client-side sorting on this column. */
  sortValue?: (row: T) => string | number | null;
  align?: "left" | "right" | "center";
  className?: string;
  headerClassName?: string;
  /** Hide below a breakpoint to keep mobile tables readable. */
  hideBelow?: "sm" | "md" | "lg" | "xl";
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[] | undefined;
  rowKey: (row: T, index: number) => string;
  loading?: boolean;
  empty?: React.ReactNode;
  onRowClick?: (row: T) => void;
  selectedKey?: string | null;
  renderExpanded?: (row: T) => React.ReactNode;
  expandedKey?: string | null;
  className?: string;
  dense?: boolean;
  skeletonRows?: number;
}

const HIDE: Record<NonNullable<Column<unknown>["hideBelow"]>, string> = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
  xl: "hidden xl:table-cell",
};

const ALIGN = { left: "text-left", right: "text-right", center: "text-center" } as const;

/** Generic, typed, dense table with optional sorting, row selection and expandable rows. */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  loading,
  empty,
  onRowClick,
  selectedKey,
  renderExpanded,
  expandedKey,
  className,
  dense = true,
  skeletonRows = 6,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<{ id: string; dir: "asc" | "desc" } | null>(null);

  const sorted = React.useMemo(() => {
    if (!rows || !sort) return rows;
    const col = columns.find((c) => c.id === sort.id);
    if (!col?.sortValue) return rows;
    const get = col.sortValue;
    return [...rows].sort((a, b) => {
      const va = get(a);
      const vb = get(b);
      if (va === vb) return 0;
      if (va === null) return 1;
      if (vb === null) return -1;
      const r = va < vb ? -1 : 1;
      return sort.dir === "asc" ? r : -r;
    });
  }, [rows, sort, columns]);

  const toggleSort = (id: string) =>
    setSort((s) => (s?.id !== id ? { id, dir: "desc" } : s.dir === "desc" ? { id, dir: "asc" } : null));

  const cellPad = dense ? "px-3 py-2" : "px-4 py-3";

  return (
    <div className={cn("w-full overflow-x-auto scrollbar-thin", className)}>
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr className="border-b border-border">
            {columns.map((c) => (
              <th
                key={c.id}
                scope="col"
                className={cn(
                  "h-8 whitespace-nowrap px-3 text-[11px] font-medium uppercase tracking-wide text-subtle-foreground",
                  ALIGN[c.align ?? "left"],
                  c.hideBelow && HIDE[c.hideBelow],
                  c.headerClassName,
                )}
              >
                {c.sortValue ? (
                  <button
                    type="button"
                    onClick={() => toggleSort(c.id)}
                    className="inline-flex items-center gap-0.5 uppercase hover:text-foreground"
                  >
                    {c.header}
                    {sort?.id === c.id ? (
                      sort.dir === "desc" ? (
                        <ChevronDown className="size-3" />
                      ) : (
                        <ChevronUp className="size-3" />
                      )
                    ) : null}
                  </button>
                ) : (
                  c.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading && !rows
            ? Array.from({ length: skeletonRows }, (_, i) => (
                <tr key={`sk-${i}`} className="border-b border-border/60">
                  {columns.map((c) => (
                    <td key={c.id} className={cn(cellPad, c.hideBelow && HIDE[c.hideBelow])}>
                      <Skeleton className="h-3.5 w-full max-w-28" />
                    </td>
                  ))}
                </tr>
              ))
            : null}
          {sorted?.map((row, i) => {
            const key = rowKey(row, i);
            const expanded = renderExpanded && expandedKey === key;
            return (
              <React.Fragment key={key}>
                <tr
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    "border-b border-border/60 transition-colors",
                    onRowClick && "cursor-pointer hover:bg-surface-2/60",
                    (selectedKey === key || expanded) && "bg-surface-2/70",
                  )}
                >
                  {columns.map((c) => (
                    <td
                      key={c.id}
                      className={cn(
                        cellPad,
                        "align-middle whitespace-nowrap",
                        ALIGN[c.align ?? "left"],
                        c.align === "right" && "tabular-nums",
                        c.hideBelow && HIDE[c.hideBelow],
                        c.className,
                      )}
                    >
                      {c.cell(row, i)}
                    </td>
                  ))}
                </tr>
                {expanded ? (
                  <tr className="border-b border-border/60 bg-background">
                    <td colSpan={columns.length} className="p-3">
                      {renderExpanded(row)}
                    </td>
                  </tr>
                ) : null}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
      {!loading && sorted && sorted.length === 0 ? <div className="border-b border-border/60">{empty}</div> : null}
    </div>
  );
}
