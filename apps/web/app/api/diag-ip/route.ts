/** Temporary: reports the shape of proxy IP headers (no values) to choose a spoof-proof client IP. */
export const dynamic = "force-dynamic";
export function GET(req: Request) {
  const xff = (req.headers.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const cf = req.headers.get("cf-connecting-ip");
  const tci = req.headers.get("true-client-ip");
  const xr = req.headers.get("x-real-ip");
  return Response.json({
    xffCount: xff.length,
    hasCf: !!cf, hasTrueClient: !!tci, hasRealIp: !!xr,
    cfEqFirst: !!cf && cf === xff[0], cfEqLast: !!cf && cf === xff[xff.length - 1],
    realEqFirst: !!xr && xr === xff[0], realEqLast: !!xr && xr === xff[xff.length - 1],
    tciEqCf: !!tci && tci === cf,
    firstIsSpoof: xff[0] === "203.0.113.7",
  }, { headers: { "cache-control": "no-store" } });
}
