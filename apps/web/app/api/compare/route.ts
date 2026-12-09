import { anthropicCreate, createCompareHandler, tesseractBackend } from "@/lib/server/compare";

/** Side-by-side test: one question, answered with Tesseract's actions and by the model alone, both measured. */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const handler = createCompareHandler({ create: anthropicCreate, backend: tesseractBackend });
export const GET = handler.GET;
export const POST = handler.POST;
