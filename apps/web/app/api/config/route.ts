import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** Non-secret runtime configuration for the dashboard (never returns the key itself). */
export function GET() {
  return NextResponse.json(
    {
      apiUrl: (process.env.NEXT_PUBLIC_IAE_API_URL ?? process.env.IAE_API_URL ?? "http://localhost:4000").replace(/\/$/, ""),
      dashboardKeyConfigured: Boolean(process.env.IAE_DASHBOARD_API_KEY || process.env.DEMO_KEY_SECRET),
      nodeEnv: process.env.NODE_ENV ?? "development",
      version: process.env.npm_package_version ?? "0.1.0",
    },
    { headers: { "cache-control": "no-store" } },
  );
}
