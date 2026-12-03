import type { Metadata } from "next";
import { Suspense } from "react";
import { ExplorerView } from "@/components/explorer/explorer-view";

export const metadata: Metadata = { title: "Action Explorer" };

export default function ActionsPage() {
  return (
    <Suspense>
      <ExplorerView />
    </Suspense>
  );
}
