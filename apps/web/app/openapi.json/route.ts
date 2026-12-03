import { passthrough } from "@/lib/server/upstream";

export const dynamic = "force-dynamic";
export const GET = (req: Request) => passthrough(req, "/openapi.json");
