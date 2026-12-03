import { passthrough } from "@/lib/server/upstream";

/** Interactive API reference on this domain. */
export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ path?: string[] }> };
export const GET = async (req: Request, ctx: Ctx) => {
  const { path } = await ctx.params;
  return passthrough(req, `/docs${path?.length ? `/${path.map((s) => encodeURIComponent(decodeURIComponent(s))).join("/")}` : ""}`);
};
