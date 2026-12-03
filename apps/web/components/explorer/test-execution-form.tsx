"use client";

import type { ActionDTO } from "@iae/shared-types";
import { Play, ShieldAlert } from "lucide-react";
import { ExecutionResult } from "@/components/executions/execution-result";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Callout } from "@/components/ui/page";
import { SchemaFormFields } from "@/components/ui/schema-form-fields";
import { Select } from "@/components/ui/select";
import { ErrorState } from "@/components/ui/states";
import { useTestExecution } from "@/hooks/use-test-execution";

export function TestExecutionForm({ action }: { action: ActionDTO }) {
  const t = useTestExecution(action);
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Test execution</CardTitle>
          <span className="font-mono text-[11px] text-subtle-foreground">POST /v1/executions</span>
        </CardHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            t.submit();
          }}
        >
          <CardContent className="flex flex-col gap-4">
            {action.sideEffect === "write_irreversible" ? (
              <Callout tone="warning" icon={<ShieldAlert />} title="Irreversible side effect">
                Production runs will return APPROVAL_REQUIRED until a human approves. Use sandbox to test safely.
              </Callout>
            ) : null}
            {t.fields.length === 0 ? (
              <p className="text-xs text-muted-foreground">This action takes no inputs.</p>
            ) : (
              <SchemaFormFields fields={t.fields} values={t.values} errors={t.errors} onChange={t.setValue} idPrefix="exec" />
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Environment" htmlFor="exec-env">
                <Select
                  id="exec-env"
                  value={t.environment}
                  onValueChange={(v) => t.setEnvironment(v === "production" ? "production" : "sandbox")}
                  options={[
                    { value: "sandbox", label: "sandbox" },
                    { value: "production", label: "production" },
                  ]}
                />
              </Field>
              <Field label="Approval ID" htmlFor="exec-approval" hint="Only for approved sensitive operations.">
                <Input id="exec-approval" value={t.approvalId} onChange={(e) => t.setApprovalId(e.target.value)} className="font-mono" placeholder="optional" />
              </Field>
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button type="submit" variant="primary" size="sm" loading={t.pending}>
              {!t.pending ? <Play /> : null}
              Execute
            </Button>
          </CardFooter>
        </form>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Result</CardTitle>
        </CardHeader>
        <CardContent>
          {t.error ? <ErrorState error={t.error} /> : null}
          {t.result ? (
            <ExecutionResult result={t.result} />
          ) : !t.error ? (
            <p className="text-xs text-muted-foreground">Run the action to see its status, receipt, evidence and output.</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
