"use client";

import type { SchemaLite } from "@iae/shared-types";
import { useState } from "react";
import { flattenSchema } from "@/lib/schema-form";
import { cn } from "@/lib/utils";
import { Badge } from "./badge";
import { JsonViewer } from "./json-viewer";
import { EmptyState } from "./states";

/** Renders a SchemaLite as a field table with a raw-JSON toggle. */
export function SchemaTable({ schema, title }: { schema: SchemaLite | null | undefined; title: string }) {
  const [raw, setRaw] = useState(false);
  const rows = flattenSchema(schema);
  return (
    <div className="rounded-md border border-border">
      <div className="flex h-9 items-center justify-between border-b border-border px-3">
        <span className="text-xs font-medium text-foreground">{title}</span>
        <div className="flex items-center rounded-md border border-border p-0.5 text-[11px]">
          {(["Fields", "JSON"] as const).map((label) => {
            const on = (label === "JSON") === raw;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setRaw(label === "JSON")}
                className={cn("rounded px-2 py-0.5", on ? "bg-surface-2 text-foreground" : "text-muted-foreground")}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
      {!schema ? (
        <EmptyState compact title="No schema declared" />
      ) : raw ? (
        <JsonViewer value={schema} className="rounded-none border-0" defaultDepth={4} title="schema" />
      ) : rows.length === 0 ? (
        <EmptyState compact title="No fields" description={`Type: ${schema.type}`} />
      ) : (
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-subtle-foreground">
                <th className="h-7 px-3 font-medium">Field</th>
                <th className="px-3 font-medium">Type</th>
                <th className="px-3 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.path} className="border-b border-border/60 last:border-0">
                  <td className="whitespace-nowrap px-3 py-1.5 align-top font-mono text-foreground">
                    <span className={cn(r.depth === 1 && "pl-3", r.depth === 2 && "pl-6", r.depth >= 3 && "pl-9")}>
                      {r.path.split(".").pop()}
                    </span>
                    {r.required ? <span className="ml-1 text-danger">*</span> : null}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 align-top">
                    <span className="font-mono text-info">{r.type}</span>
                    {r.nullable ? <span className="ml-1 font-mono text-subtle-foreground">| null</span> : null}
                  </td>
                  <td className="px-3 py-1.5 align-top text-muted-foreground">
                    {r.description ?? <span className="text-subtle-foreground">—</span>}
                    {r.constraints.length > 0 ? (
                      <span className="mt-1 flex flex-wrap gap-1">
                        {r.constraints.map((c) => (
                          <Badge key={c} tone="outline" mono>
                            {c}
                          </Badge>
                        ))}
                      </span>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
