"use client";

import { Sheet, SheetContent } from "@/components/ui/dialog";
import { ErrorState, LoadingBlock } from "@/components/ui/states";
import { useExecution, useExecutionReceipt } from "@/hooks/use-executions";
import { ExecutionResult } from "./execution-result";
import { ReceiptView } from "./receipt-view";

/** Right-hand drawer showing an execution's status, receipt (with hash verification), evidence and output. */
export function ExecutionDrawer({ id, onClose }: { id: string | null; onClose: () => void }) {
  const q = useExecution(id);
  // The receipt endpoint also re-verifies the receipt hash (hashValid).
  const receipt = useExecutionReceipt(id, Boolean(q.data));
  const hashValid = receipt.data?.hashValid;

  return (
    <Sheet open={Boolean(id)} onOpenChange={(o) => (!o ? onClose() : undefined)}>
      <SheetContent title={q.data?.execution.actionKey ?? "Execution"} description={id ?? undefined}>
        <div className="flex flex-col gap-4 p-4">
          {q.error ? <ErrorState error={q.error} onRetry={() => void q.refetch()} /> : null}
          {q.isLoading ? <LoadingBlock rows={8} /> : null}
          {q.data ? <ExecutionResult result={q.data} hashValid={hashValid} /> : null}
          {q.data && !q.data.receipt && receipt.data ? <ReceiptView receipt={receipt.data} hashValid={hashValid} /> : null}
        </div>
      </SheetContent>
    </Sheet>
  );
}
