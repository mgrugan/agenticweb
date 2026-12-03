"use client";

import { Radar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { ErrorState } from "@/components/ui/states";
import { Switch } from "@/components/ui/switch";
import { useDiscoveryForm } from "@/hooks/use-discovery-form";
import { useServices } from "@/hooks/use-services";
import { cn } from "@/lib/utils";

function Segmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: string }>;
}) {
  return (
    <div className="grid grid-flow-col gap-0.5 rounded-md border border-input bg-background p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={cn(
            "h-6 rounded px-2 text-xs transition-colors",
            value === o.value ? "bg-surface-2 text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function DiscoveryJobForm() {
  const services = useServices();
  const { form, set, errors, submit, pending, error } = useDiscoveryForm();

  const serviceOptions = (services.data?.items ?? []).map((s) => ({
    value: s.slug,
    label: `${s.name}${s.authorized ? "" : " (unauthorized)"}`,
    disabled: !s.authorized,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>New discovery job</CardTitle>
        <span className="font-mono text-[11px] text-subtle-foreground">POST /v1/discovery/jobs</span>
      </CardHeader>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <CardContent className="flex flex-col gap-4">
          <Field
            label="Target service"
            htmlFor="dj-service"
            required
            error={errors.serviceId ?? null}
            hint="Only services with recorded authorization can be explored."
          >
            <Select
              id="dj-service"
              value={form.serviceId}
              onValueChange={(v) => set("serviceId", v)}
              placeholder={services.isLoading ? "Loading services…" : "Select a service"}
              options={serviceOptions}
            />
          </Field>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Discovery depth" hint="1 = surface endpoints · 5 = deep multi-step flows" error={errors.depth ?? null}>
              <Segmented
                value={String(form.depth)}
                onChange={(v) => set("depth", Number(v))}
                options={["1", "2", "3", "4", "5"].map((d) => ({ value: d, label: d }))}
              />
            </Field>
            <Field label="Mode" hint="read_only never sends mutating requests.">
              <Segmented
                value={form.mode}
                onChange={(v) => set("mode", v)}
                options={[
                  { value: "read_only", label: "read-only" },
                  { value: "sandbox", label: "sandbox" },
                ]}
              />
            </Field>
            <Field label="Max compute budget (USD)" htmlFor="dj-budget" error={errors.maxComputeBudgetUsd ?? null}>
              <Input id="dj-budget" type="number" step="0.01" min="0" className="font-mono" value={form.maxComputeBudgetUsd} onChange={(e) => set("maxComputeBudgetUsd", e.target.value)} />
            </Field>
            <Field label="Max candidate workflows" htmlFor="dj-cand" error={errors.maxCandidates ?? null}>
              <Input id="dj-cand" type="number" min="1" max="200" className="font-mono" value={form.maxCandidates} onChange={(e) => set("maxCandidates", e.target.value)} />
            </Field>
          </div>

          <Field
            label="Model provider"
            hint={
              form.modelProvider === "deterministic"
                ? "Deterministic = rule-based provider, no paid API calls. Results are labelled deterministic, not live."
                : "Anthropic = live model calls billed against the budget above."
            }
          >
            <Segmented
              value={form.modelProvider}
              onChange={(v) => set("modelProvider", v)}
              options={[
                { value: "deterministic", label: "deterministic (no paid API)" },
                { value: "anthropic", label: "anthropic (live)" },
              ]}
            />
          </Field>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Model" htmlFor="dj-model" hint="Optional; provider default if empty." error={errors.model ?? null}>
              <Input
                id="dj-model"
                className="font-mono"
                value={form.model}
                disabled={form.modelProvider === "deterministic"}
                placeholder={form.modelProvider === "deterministic" ? "n/a" : "provider default"}
                onChange={(e) => set("model", e.target.value)}
              />
            </Field>
            <Field label="Parallel workers" htmlFor="dj-workers" error={errors.parallelWorkers ?? null}>
              <Input id="dj-workers" type="number" min="1" max="32" className="font-mono" value={form.parallelWorkers} onChange={(e) => set("parallelWorkers", e.target.value)} />
            </Field>
            <Field label="Min validation samples" htmlFor="dj-samples" error={errors["minValidation.minSamples"] ?? null}>
              <Input id="dj-samples" type="number" min="1" max="1000" className="font-mono" value={form.minSamples} onChange={(e) => set("minSamples", e.target.value)} />
            </Field>
            <Field
              label="Min Wilson lower bound"
              htmlFor="dj-wilson"
              hint="Candidates publish only if the 95% lower bound clears this."
              error={errors["minValidation.minWilsonLowerBound"] ?? null}
            >
              <Input id="dj-wilson" type="number" step="0.05" min="0" max="1" className="font-mono" value={form.minWilsonLowerBound} onChange={(e) => set("minWilsonLowerBound", e.target.value)} />
            </Field>
          </div>

          <div className="flex flex-col gap-3 rounded-md border border-border p-3">
            <label className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
              Override target (OpenAPI spec, website or MCP server URL)
              <Switch checked={form.overrideTarget} onCheckedChange={(c) => set("overrideTarget", c)} />
            </label>
            {form.overrideTarget ? (
              <div className="grid gap-3 sm:grid-cols-[140px_1fr]">
                <Select
                  aria-label="Target type"
                  value={form.targetType}
                  onValueChange={(v) => set("targetType", v === "website" ? "website" : v === "mcp" ? "mcp" : "openapi")}
                  options={[
                    { value: "openapi", label: "openapi" },
                    { value: "website", label: "website" },
                    { value: "mcp", label: "mcp" },
                  ]}
                />
                <Input
                  aria-label="Target URL"
                  className="font-mono"
                  placeholder="https://…"
                  value={form.targetUrl}
                  onChange={(e) => set("targetUrl", e.target.value)}
                  aria-invalid={Boolean(errors["target.url"])}
                />
                {errors["target.url"] ? <p className="text-[11px] text-danger sm:col-span-2">{errors["target.url"]}</p> : null}
              </div>
            ) : null}
          </div>
          {error ? <ErrorState error={error} compact /> : null}
        </CardContent>
        <CardFooter className="justify-end">
          <Button type="submit" variant="primary" size="sm" loading={pending} disabled={!form.serviceId}>
            {!pending ? <Radar /> : null}
            Start discovery
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
