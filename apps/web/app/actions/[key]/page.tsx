import type { Metadata } from "next";
import { ActionDetailView } from "@/components/explorer/action-detail-view";

type Props = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { key } = await params;
  return { title: decodeURIComponent(key) };
}

export default async function ActionDetailPage({ params }: Props) {
  const { key } = await params;
  return <ActionDetailView actionKey={decodeURIComponent(key)} />;
}
