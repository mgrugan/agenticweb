"use client";

import type { WorkflowVersionDTO } from "@iae/shared-types";
import { useEffect, useMemo, useState } from "react";
import { prettyJson, safeJsonParse } from "@/lib/utils";
import { useAction, useActions } from "./use-actions";
import { useApprovals } from "./use-governance";
import { useUrlState } from "./use-url-state";
import { useActivateWorkflow, useValidateWorkflow } from "./use-workflows";

const KEYS = ["action", "version"] as const;

/** All Workflow Studio state: selected action/version, JSON editor, validation, activation. */
export function useWorkflowStudio() {
  const [url, setUrl] = useUrlState(KEYS);
  const actions = useActions({ limit: 200 });
  const actionKey = url.action || actions.data?.items[0]?.key || "";
  const action = useAction(actionKey || null);
  const approvals = useApprovals("pending");
  const publishApprovals = useMemo(
    () => (approvals.data?.items ?? []).filter((a) => a.subject === "workflow_publish"),
    [approvals.data],
  );

  const versions: WorkflowVersionDTO[] = useMemo(
    () => [...(action.data?.workflows ?? [])].sort((a, b) => b.version - a.version),
    [action.data],
  );
  const selected =
    versions.find((v) => v.id === url.version) ??
    versions.find((v) => v.id === action.data?.currentWorkflowId) ??
    versions[0] ??
    null;

  const [draft, setDraft] = useState("");
  useEffect(() => {
    setDraft(selected ? prettyJson(selected.definition) : "");
  }, [selected?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const parsed = useMemo(() => safeJsonParse(draft), [draft]);
  const dirty = selected ? draft !== prettyJson(selected.definition) : false;
  const validate = useValidateWorkflow();
  const activate = useActivateWorkflow();

  useEffect(() => {
    validate.reset();
  }, [selected?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    actions,
    actionKey,
    selectAction: (key: string) => setUrl({ action: key, version: null }),
    action,
    versions,
    selected,
    selectVersion: (v: WorkflowVersionDTO) => setUrl({ action: actionKey, version: v.id }),
    publishApprovals,
    approvals,
    draft,
    setDraft,
    resetDraft: () => setDraft(selected ? prettyJson(selected.definition) : ""),
    dirty,
    parseError: parsed.ok ? null : parsed.error,
    validate: () => {
      if (!selected || !parsed.ok) return;
      validate.mutate({ id: selected.id, definition: parsed.value });
    },
    validation: validate.data,
    validationError: validate.error,
    validating: validate.isPending,
    activate: (v: WorkflowVersionDTO) => activate.mutate(v.id),
    activatingId: activate.isPending ? (activate.variables ?? null) : null,
    activateError: activate.error,
  };
}
