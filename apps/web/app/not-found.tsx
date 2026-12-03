import Link from "next/link";
import { PageContainer } from "@/components/ui/page";

export default function NotFound() {
  return (
    <PageContainer className="items-center py-24 text-center">
      <p className="font-mono text-xs text-subtle-foreground">404</p>
      <h1 className="text-lg font-semibold">Page not found</h1>
      <Link href="/" className="text-sm text-primary hover:underline">
        Back to overview
      </Link>
    </PageContainer>
  );
}
