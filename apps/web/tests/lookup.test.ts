import { describe, expect, it } from "vitest";
import { buildIndex, lookup, type Listed } from "@/lib/server/lookup";

const docs: Listed[] = [
  { key: "data.carbon_intensity_intensity.get", name: "Current carbon intensity", description: "Carbon intensity of the GB electricity grid", serviceSlug: "carbon-intensity-uk" },
  { key: "tools.org_x_grid.get", name: "Current carbon intensity", description: "Carbon intensity of the GB electricity grid", serviceSlug: "org-example" },
  { key: "finance.mempool_fees.get", name: "Recommended fees", description: "Bitcoin transaction fees for fast confirmation", serviceSlug: "mempool-space" },
];

describe("in-memory action lookup", () => {
  it("finds the matching action, hand-checked sites first, and handles plurals", () => {
    const ix = buildIndex(docs);
    expect(lookup(ix, "carbon intensity great britain electricity grid")[0]!.key).toBe("data.carbon_intensity_intensity.get");
    expect(lookup(ix, "bitcoin fee")[0]!.key).toBe("finance.mempool_fees.get");
    expect(lookup(ix, "zebra")).toEqual([]);
    expect(lookup(ix, "")).toEqual([]);
  });
});
