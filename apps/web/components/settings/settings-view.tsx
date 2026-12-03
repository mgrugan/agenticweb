"use client";

import { ExternalLink, FlaskConical, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KeyValueList } from "@/components/ui/misc";
import { Callout, PageContainer, PageHeader } from "@/components/ui/page";
import { MutationFeedback } from "@/components/ui/states";
import { useDemoServiceChange, useHealth, useWebConfig } from "@/hooks/use-platform";
import { cn } from "@/lib/utils";
import { ServicesAuthorization } from "./services-authorization";

function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const options = [
    { value: "dark", label: "Dark", icon: Moon },
    { value: "light", label: "Light", icon: Sun },
    { value: "system", label: "System", icon: Monitor },
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {options.map((o) => {
        const Icon = o.icon;
        const active = mounted && theme === o.value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => setTheme(o.value)}
            aria-pressed={active}
            className={cn(
              "flex h-16 flex-col items-center justify-center gap-1.5 rounded-md border text-xs transition-colors",
              active ? "border-primary bg-primary-muted text-foreground" : "border-border text-muted-foreground hover:border-border-strong",
            )}
          >
            <Icon className="size-4" />
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function DemoControls() {
  const change = useDemoServiceChange();
  const [version, setVersion] = useState<1 | 2 | null>(null);
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-muted-foreground">
        Simulate the demo-commerce API changing its contract. <span className="font-mono">v2</span> renames fields so the cached workflow
        fails structurally; the engine should detect it, queue a repair discovery job and hold the repaired workflow for approval.{" "}
        <span className="font-mono">v1</span> restores the original API.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {([1, 2] as const).map((v) => (
          <Button
            key={v}
            size="sm"
            variant={v === 2 ? "danger-outline" : "outline"}
            loading={change.isPending && change.variables === v}
            disabled={change.isPending}
            onClick={() => change.mutate(v, { onSuccess: () => setVersion(v) })}
          >
            {v === 1 ? "Restore API v1" : "Break: switch to API v2"}
          </Button>
        ))}
        {version ? (
          <Badge tone={version === 2 ? "warning" : "success"} mono>
            demo-commerce now on v{version}
          </Badge>
        ) : null}
      </div>
      <MutationFeedback error={change.error} />
    </div>
  );
}

export function SettingsView() {
  const config = useWebConfig();
  const health = useHealth();
  const apiUrl = config.data?.apiUrl ?? "—";
  return (
    <PageContainer>
      <PageHeader title="Settings" description="Appearance, API connection, environment and demo controls." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
          </CardHeader>
          <CardContent>
            <ThemeSelector />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>API connection</CardTitle>
            {config.data ? (
              <div className="flex gap-1.5">
                <Button variant="ghost" size="xs" asChild>
                  <a href={`${apiUrl}/docs`} target="_blank" rel="noreferrer">
                    Docs <ExternalLink />
                  </a>
                </Button>
              </div>
            ) : null}
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <KeyValueList
              items={[
                { label: "API base URL", value: apiUrl, mono: true },
                { label: "Browser proxy", value: "/api/iae/*", mono: true },
                {
                  label: "Dashboard API key",
                  value: config.data ? (
                    <Badge tone={config.data.dashboardKeyConfigured ? "success" : "warning"}>
                      {config.data.dashboardKeyConfigured ? "configured (server-side)" : "not configured"}
                    </Badge>
                  ) : (
                    "—"
                  ),
                },
                {
                  label: "API health",
                  value: health.error ? (
                    <Badge tone="danger">unreachable</Badge>
                  ) : health.data ? (
                    <Badge tone={health.data.ok ? "success" : "warning"}>
                      {health.data.ok ? "ok" : "degraded"} · db {String(health.data.db)} · redis {String(health.data.redis)}
                    </Badge>
                  ) : (
                    "—"
                  ),
                },
                { label: "OpenAPI spec", value: `${apiUrl}/openapi.json`, mono: true },
              ]}
            />
            <p className="text-[11px] text-subtle-foreground">
              The key is read from <code className="font-mono">IAE_DASHBOARD_API_KEY</code> on the Next.js server and attached by the proxy. It
              never reaches the browser.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Environment</CardTitle>
          </CardHeader>
          <CardContent>
            <KeyValueList
              items={[
                { label: "Organization", value: "Acme Labs" },
                { label: "Node environment", value: config.data?.nodeEnv ?? "—", mono: true },
                { label: "Dashboard version", value: config.data?.version ?? "—", mono: true },
                { label: "API version", value: "v1", mono: true },
              ]}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FlaskConical className="size-4 text-warning" />
              Demo controls
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Callout tone="warning">Affects shared demo state for everyone using this API instance.</Callout>
            <DemoControls />
          </CardContent>
        </Card>
      </div>
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Services &amp; authorization</CardTitle>
          <span className="text-[11px] text-subtle-foreground">Discovery only runs against services with recorded authorization</span>
        </CardHeader>
        <ServicesAuthorization />
      </Card>
    </PageContainer>
  );
}
