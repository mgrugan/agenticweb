import type { Metadata } from "next";
import { BusinessView } from "@/components/consumer/business";
import { PUBLIC_API_URL } from "@/lib/server/upstream";

export const metadata: Metadata = { title: "For companies & developers" };
export const dynamic = "force-dynamic";

export default function BusinessPage() {
  return <BusinessView apiUrl={PUBLIC_API_URL} />;
}
