import { passthrough } from "@/lib/server/upstream";

/** REST API on this domain: forwards /v1/* to the API with the caller's own key. */
export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ path: string[] }> };
const handle = async (req: Request, ctx: Ctx) => {
  const { path } = await ctx.params;
  return passthrough(req, `/v1/${path.map((s) => encodeURIComponent(decodeURIComponent(s))).join("/")}`);
};
export const GET = handle;
export const POST = handle;
export const DELETE = handle;
