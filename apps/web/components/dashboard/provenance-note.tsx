import { Info } from "lucide-react";
import { ProvenanceBreakdown } from "@/components/ui/badges";
import { formatRelativeTime } from "@/lib/format";

/** Explains where the numbers come from so seeded / deterministic data is never mistaken for live data. */
export function ProvenanceNote({
  note,
  breakdown,
  generatedAt,
}: {
  note: string;
  breakdown: Record<string, number>;
  generatedAt?: string;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-md border border-border bg-surface px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
      <p className="flex min-w-0 items-start gap-2 text-xs text-muted-foreground">
        <Info className="mt-px size-3.5 shrink-0 text-info" />
        <span>
          {note}
          {generatedAt ? <span className="text-subtle-foreground"> · generated {formatRelativeTime(generatedAt)}</span> : null}
        </span>
      </p>
      <ProvenanceBreakdown breakdown={breakdown} className="shrink-0" />
    </div>
  );
}
