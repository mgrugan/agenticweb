import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { clearPackedCache, loadPacked, packedFiles, type PackedSite } from "../../packages/integrations/src/index.js";
import { readPacked, writePacked } from "../../packages/site-agent/src/pack.js";

const site = (i: number, feed = false): PackedSite => ({
  s: `org-site-${String(i).padStart(3, "0")}`,
  n: `Site ${i} "Ünïcode"`,
  c: "business",
  o: `https://site${i}.example`,
  p: "",
  w: feed ? "" : "hello",
  r: "none",
  t: "2026-12-12T00:00:00.000Z",
  k: `org_site_${i}`,
  a: feed ? ["latestUpdates"] : ["searchSite"],
  ...(feed ? { f: "/feed/" } : {}),
});

describe("packed library files", () => {
  const dirs: string[] = [];
  const fresh = () => {
    const d = mkdtempSync(join(tmpdir(), "packed-"));
    dirs.push(d);
    mkdirSync(join(d, "_packed"));
    for (const kind of ["wordpress", "feed"]) writeFileSync(join(d, "_packed", `${kind}.openapi.json`), "{}");
    return d;
  };
  const lines = (d: string, f: string) => readFileSync(join(d, "_packed", f), "utf8").split("\n").filter(Boolean).length;
  afterEach(() => {
    clearPackedCache();
    for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
  });

  it("continues a kind in numbered files once one is full, and reads them all back", () => {
    const d = fresh();
    const all = [...Array.from({ length: 7 }, (_, i) => site(i)), site(50, true)];
    writePacked(d, all, 3);
    expect(packedFiles(d, "wordpress")).toEqual(["wordpress.jsonl", "wordpress-2.jsonl", "wordpress-3.jsonl"]);
    expect(packedFiles(d, "feed")).toEqual(["feed.jsonl"]);
    expect([3, 3, 1]).toEqual(packedFiles(d, "wordpress").map((f) => lines(d, f)));
    expect(readPacked(d).sort((a, b) => a.s.localeCompare(b.s))).toEqual(all);
    expect(loadPacked(d).sites.get("org-site-006")?.file).toBe("wordpress-3.jsonl");
  });

  it("leaves earlier files as they were when sites are added, and fills gaps left by removed sites", () => {
    const d = fresh();
    writePacked(d, Array.from({ length: 6 }, (_, i) => site(i + 10)), 3);
    const first = readFileSync(join(d, "_packed", "wordpress.jsonl"), "utf8");
    // A site that sorts before everything else still goes to a new file.
    writePacked(d, [...readPacked(d), site(1)], 3);
    expect(readFileSync(join(d, "_packed", "wordpress.jsonl"), "utf8")).toBe(first);
    expect(loadPacked(d).sites.get("org-site-001")?.file).toBe("wordpress-3.jsonl");
    // Remove one from the first file: the next new site takes its place, and an emptied file is deleted.
    writePacked(d, readPacked(d).filter((s) => s.s !== "org-site-010" && s.s !== "org-site-001"), 3);
    expect(readdirSync(join(d, "_packed")).filter((f) => f.endsWith(".jsonl")).sort()).toEqual(["wordpress-2.jsonl", "wordpress.jsonl"]);
    writePacked(d, [...readPacked(d), site(2)], 3);
    expect(loadPacked(d).sites.get("org-site-002")?.file).toBe("wordpress.jsonl");
    expect(readPacked(d)).toHaveLength(6);
  });
});
