import type { Metadata } from "next";
import { DiscoveryJobDetailView } from "@/components/discovery/job-detail-view";

export const metadata: Metadata = { title: "Discovery job" };

type Props = { params: Promise<{ id: string }> };

export default async function DiscoveryJobPage({ params }: Props) {
  const { id } = await params;
  return <DiscoveryJobDetailView id={decodeURIComponent(id)} />;
}
