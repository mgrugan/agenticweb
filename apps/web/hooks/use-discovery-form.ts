"use client";

import { DiscoveryJobRequestZ, type DiscoveryJobRequestInput, type DiscoveryMode, type ModelProviderId, type TargetType } from "@iae/shared-types";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCreateDiscoveryJob } from "./use-discovery";

export interface DiscoveryFormState {
  serviceId: string;
  depth: number;
  maxComputeBudgetUsd: string;
  maxCandidates: string;
  modelProvider: ModelProviderId;
  model: string;
  parallelWorkers: string;
  minSamples: string;
  minWilsonLowerBound: string;
  mode: DiscoveryMode;
  overrideTarget: boolean;
  targetType: TargetType;
  targetUrl: string;
}

export const DEFAULT_DISCOVERY_FORM: DiscoveryFormState = {
  serviceId: "",
  depth: 2,
  maxComputeBudgetUsd: "1",
  maxCandidates: "25",
  modelProvider: "deterministic",
  model: "",
  parallelWorkers: "4",
  minSamples: "5",
  minWilsonLowerBound: "0.5",
  mode: "sandbox",
  overrideTarget: false,
  targetType: "openapi",
  targetUrl: "",
};

export function toDiscoveryRequest(f: DiscoveryFormState): DiscoveryJobRequestInput {
  return {
    serviceId: f.serviceId,
    depth: f.depth,
    maxComputeBudgetUsd: Number(f.maxComputeBudgetUsd),
    maxCandidates: Number(f.maxCandidates),
    modelProvider: f.modelProvider,
    ...(f.model.trim() ? { model: f.model.trim() } : {}),
    parallelWorkers: Number(f.parallelWorkers),
    minValidation: { minSamples: Number(f.minSamples), minWilsonLowerBound: Number(f.minWilsonLowerBound) },
    mode: f.mode,
    ...(f.overrideTarget && f.targetUrl.trim() ? { target: { type: f.targetType, url: f.targetUrl.trim() } } : {}),
  };
}

/** Form state + client-side validation (using the shared zod schema) + submission. */
export function useDiscoveryForm() {
  const [form, setForm] = useState<DiscoveryFormState>(DEFAULT_DISCOVERY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const create = useCreateDiscoveryJob();
  const router = useRouter();

  const set = <K extends keyof DiscoveryFormState>(k: K, v: DiscoveryFormState[K]) => setForm((f) => ({ ...f, [k]: v }));

  const submit = () => {
    const req = toDiscoveryRequest(form);
    const parsed = DiscoveryJobRequestZ.safeParse(req);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[issue.path.join(".")] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    create.mutate(req, { onSuccess: (job) => router.push(`/discovery/${job.id}`) });
  };

  return {
    form,
    set,
    errors,
    submit,
    reset: () => setForm(DEFAULT_DISCOVERY_FORM),
    pending: create.isPending,
    error: create.error,
  };
}
