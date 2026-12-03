import type { Metadata } from "next";
import { headers } from "next/headers";
import { BusinessLanding } from "@/components/consumer/business-landing";
import { BusinessView } from "@/components/consumer/business";
import { ApiLines } from "@/components/nexa/api-lines";

export const metadata: Metadata = { title: "For businesses" };
export const dynamic = "force-dynamic";

/** Companies connect to this same domain (/v1, /mcp, /docs are forwarded to the API). */
export default async function BusinessPage() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return (
    <>
      <BusinessLanding />
      <ApiLines />
      <div id="connect" style={{ scrollMarginTop: 72 }}>
        <BusinessView apiUrl={process.env.IAE_PUBLIC_API_URL ?? `${proto}://${host}`} />
      </div>
    </>
  );
}
