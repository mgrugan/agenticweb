import { describe, expect, it } from "vitest";
import { buildIndex, contains, fingerprint, normaliseDomain } from "../../apps/web/lib/server/threats.js";

describe("threat index", () => {
  const index = buildIndex("# comment\nevil.com\n*.phish.net\nevil.com\n\nbad.example\n");
  it("de-duplicates, sorts and finds listed domains", () => {
    expect(index.length).toBe(3);
    for (let i = 1; i < index.length; i++) expect(index[i]! > index[i - 1]!).toBe(true);
    expect(contains(index, fingerprint("evil.com"))).toBe(true);
    expect(contains(index, fingerprint("phish.net"))).toBe(true);
    expect(contains(index, fingerprint("good.com"))).toBe(false);
  });
  it("normalises links to hosts", () => {
    expect(normaliseDomain("https://Login.Evil.com:443/x?y=1")).toBe("login.evil.com");
    expect(normaliseDomain("www.example.org")).toBe("example.org");
    expect(normaliseDomain("not a domain")).toBeNull();
    expect(normaliseDomain("localhost")).toBeNull();
  });
});
