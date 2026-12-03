import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkflowStudioView } from "@/components/workflows/workflow-studio-view";

export const metadata: Metadata = { title: "Workflow Studio" };

export default function WorkflowsPage() {
  return (
    <Suspense>
      <WorkflowStudioView />
    </Suspense>
  );
}
