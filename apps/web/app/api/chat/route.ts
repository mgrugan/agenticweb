import { createChatHandler } from "@/lib/server/chat";
import { anthropicCall } from "@/lib/server/chat-model";

/** AI chat: returns a validated intent, or { fallback: true } so the browser uses the rule-based assistant. */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export const POST = createChatHandler({ call: anthropicCall });
