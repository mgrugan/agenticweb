"use client";

import { ExternalLink, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { CodeBlock, JsonViewer } from "@/components/ui/json-viewer";
import { Field } from "@/components/ui/label";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { Select } from "@/components/ui/select";
import { ErrorState } from "@/components/ui/states";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePlayground } from "@/hooks/use-playground";
import { useWebConfig } from "@/hooks/use-platform";
import { formatDuration } from "@/lib/format";
import { ENDPOINTS, type HttpMethod, PRESETS } from "@/lib/playground";
import { cn } from "@/lib/utils";

const METHOD_TONE: Record<HttpMethod, "info" | "success" | "danger"> = { GET: "info", POST: "success", DELETE: "danger" };

function statusTone(status: number) {
  if (status >= 500 || status === 0) return "danger" as const;
  if (status >= 400) return "warning" as const;
  return "success" as const;
}

export function PlaygroundView() {
  const config = useWebConfig();
  const apiUrl = config.data?.apiUrl ?? "http://localhost:4000";
  const p = usePlayground(apiUrl);
  const endpointOptions = ENDPOINTS.map((e) => ({ value: e.id, label: `${e.method.padEnd(6, " ")} ${e.path}` }));

  return (
    <PageContainer>
      <PageHeader
        title="API Playground"
        description="Send real requests through the dashboard proxy (the API key is attached server-side). Copy the equivalent curl or SDK call."
        actions={
          <>
            <Button variant="ghost" size="sm" asChild>
              <a href={`${apiUrl}/docs`} target="_blank" rel="noreferrer">
                Swagger UI
                <ExternalLink />
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href={`${apiUrl}/openapi.json`} target="_blank" rel="noreferrer">
                openapi.json
                <ExternalLink />
              </a>
            </Button>
          </>
        }
      />
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Request</CardTitle>
            <Select
              size="sm"
              aria-label="Preset"
              className="w-56"
              value=""
              onValueChange={p.applyPreset}
              placeholder="Load preset…"
              options={PRESETS.map((x) => ({ value: x.label, label: x.label }))}
            />
          </CardHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              p.send();
            }}
          >
            <CardContent className="flex flex-col gap-4">
              <div className="grid gap-2 sm:grid-cols-[110px_1fr]">
                <Select
                  aria-label="Method"
                  value={p.method}
                  onValueChange={(v) => p.setMethod(v === "POST" ? "POST" : v === "DELETE" ? "DELETE" : "GET")}
                  options={(["GET", "POST", "DELETE"] as const).map((m) => ({ value: m, label: m }))}
                  className="font-mono"
                />
                <Select aria-label="Endpoint" value={p.endpointId} onValueChange={p.selectEndpoint} options={endpointOptions} className="font-mono" />
              </div>
              <p className="-mt-2 text-[11px] text-subtle-foreground">
                <Badge tone={METHOD_TONE[p.endpoint.method]} mono>
                  {p.endpoint.method}
                </Badge>{" "}
                {p.endpoint.group} · {p.endpoint.summary}
              </p>
              {p.paramNames.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {p.paramNames.map((name) => (
                    <Field key={name} label={<span className="font-mono">:{name}</span>} htmlFor={`pp-${name}`} required>
                      <Input id={`pp-${name}`} className="font-mono" value={p.params[name] ?? ""} onChange={(e) => p.setParam(name, e.target.value)} />
                    </Field>
                  ))}
                </div>
              ) : null}
              <Field label="Query string" htmlFor="pp-query" hint="e.g. limit=20&status=active">
                <Input id="pp-query" className="font-mono" value={p.query} onChange={(e) => p.setQuery(e.target.value)} placeholder="key=value&…" />
              </Field>
              {p.sendsBody ? (
                <Field label="JSON body" htmlFor="pp-body" error={p.bodyError}>
                  <Textarea id="pp-body" value={p.body} onChange={(e) => p.setBody(e.target.value)} className="min-h-56" aria-invalid={Boolean(p.bodyError)} />
                </Field>
              ) : null}
              <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-background px-3 py-2">
                <code className="min-w-0 truncate font-mono text-xs">
                  <span className={cn("mr-2", p.method === "DELETE" ? "text-danger" : p.method === "POST" ? "text-success" : "text-info")}>{p.method}</span>
                  {p.path}
                </code>
                <Button type="submit" size="sm" variant="primary" loading={p.pending} disabled={Boolean(p.bodyError) || p.missingParams.length > 0}>
                  {!p.pending ? <Send /> : null}
                  Send
                </Button>
              </div>
              {p.missingParams.length > 0 ? (
                <p className="-mt-2 text-[11px] text-warning">Fill path parameter{p.missingParams.length > 1 ? "s" : ""}: {p.missingParams.join(", ")}</p>
              ) : null}
            </CardContent>
          </form>
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Response</CardTitle>
              {p.response ? (
                <div className="flex items-center gap-2">
                  <Badge tone={statusTone(p.response.status)} mono>
                    {p.response.status}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">{formatDuration(p.response.durationMs)}</span>
                </div>
              ) : null}
            </CardHeader>
            <CardContent>
              {p.error ? <ErrorState error={p.error} /> : null}
              {p.response ? (
                <JsonViewer value={p.response.body} title="body" defaultDepth={3} maxHeightClass="max-h-[460px]" />
              ) : !p.error ? (
                <p className="text-xs text-muted-foreground">Send a request to see the status, latency and JSON response.</p>
              ) : null}
            </CardContent>
          </Card>
          <Tabs defaultValue="curl">
            <TabsList>
              <TabsTrigger value="curl">curl</TabsTrigger>
              <TabsTrigger value="sdk">TypeScript SDK</TabsTrigger>
            </TabsList>
            <TabsContent value="curl">
              <CodeBlock code={p.snippets.curl} title="shell" />
            </TabsContent>
            <TabsContent value="sdk">
              <CodeBlock code={p.snippets.sdk} title="typescript" />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </PageContainer>
  );
}
