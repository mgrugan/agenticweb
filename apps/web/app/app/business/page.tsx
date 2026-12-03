import type { Metadata } from "next";
import { headers } from "next/headers";
import { BusinessView } from "@/components/consumer/business";

export const metadata: Metadata = { title: "For companies & developers" };
export const dynamic = "force-dynamic";

/** Companies connect to this same domain (/v1, /mcp, /docs are forwarded to the API). */
export default async function BusinessPage() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return <BusinessView apiUrl={process.env.IAE_PUBLIC_API_URL ?? `${proto}://${host}`} />;
}
