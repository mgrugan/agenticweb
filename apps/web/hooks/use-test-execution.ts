"use client";

import type { ActionDTO, ExecutionEnvironment } from "@iae/shared-types";
import { useEffect, useMemo, useState } from "react";
import { coerceFormValues, initialFormValues, schemaToFormFields, type FormValues } from "@/lib/schema-form";
import { useExecute } from "./use-executions";

/** Form state for executing an action from a form generated from its input schema. */
export function useTestExecution(action: ActionDTO) {
  const fields = useMemo(() => schemaToFormFields(action.inputSchema), [action.inputSchema]);
  const [values, setValues] = useState<FormValues>(() => initialFormValues(fields));
  const [environment, setEnvironment] = useState<ExecutionEnvironment>("sandbox");
  const [approvalId, setApprovalId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const execute = useExecute();

  useEffect(() => {
    setValues(initialFormValues(fields));
    setErrors({});
  }, [fields]);

  const submit = () => {
    const { inputs, errors: errs } = coerceFormValues(fields, values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    execute.mutate({
      action: action.key,
      service: action.serviceSlug,
      inputs,
      constraints: { environment },
      ...(approvalId.trim() ? { approvalId: approvalId.trim() } : {}),
    });
  };

  return {
    fields,
    values,
    setValue: (name: string, v: string | boolean) => setValues((prev) => ({ ...prev, [name]: v })),
    errors,
    environment,
    setEnvironment,
    approvalId,
    setApprovalId,
    submit,
    result: execute.data,
    error: execute.error,
    pending: execute.isPending,
    reset: execute.reset,
  };
}
