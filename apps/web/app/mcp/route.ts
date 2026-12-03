import { passthrough } from "@/lib/server/upstream";

/** MCP endpoint on this domain: forwards to the API's /mcp with the caller's own key. */
export const dynamic = "force-dynamic";
export const POST = (req: Request) => passthrough(req, "/mcp");
export const GET = (req: Request) => passthrough(req, "/mcp");
