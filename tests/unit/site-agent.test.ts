import { describe, expect, it } from "vitest";
import { LOW_VALUE_PATH, PLACEHOLDER_HOST } from "../../packages/site-agent/src/learn.js";
import { parseRobots } from "../../packages/site-agent/src/robots.js";
import { sampleInputs } from "../../packages/site-agent/src/samples.js";
import { normaliseSpec } from "../../packages/site-agent/src/spec.js";

describe("site agent: robots.txt", () => {
  const robots = parseRobots(
    ["User-agent: *", "Disallow: /private", "Allow: /private/ok", "Crawl-delay: 5", "", "User-agent: ActionEngineBot", "Disallow: /no-bots", "Sitemap: https://x.test/sitemap.xml"].join("\n"),
  );
  it("uses the group addressed to our bot over the wildcard group", () => {
    expect(robots.allows("/no-bots/page")).toBe(false);
    expect(robots.allows("/private")).toBe(true); // our group doesn't disallow it
  });
  it("applies longest-match rules for other bots", () => {
    const generic = parseRobots("User-agent: *\nDisallow: /private\nAllow: /private/ok\n");
    expect(generic.allows("/private/x")).toBe(false);
    expect(generic.allows("/private/ok")).toBe(true);
    expect(generic.allows("/public")).toBe(true);
  });
  it("collects sitemaps", () => {
    expect(robots.sitemaps).toContain("https://x.test/sitemap.xml");
  });
});

describe("site agent: reading API descriptions", () => {
  const spec = normaliseSpec({
    openapi: "3.0.0",
    info: { title: "Demo" },
    servers: [{ url: "https://api.demo.dev/v1" }],
    paths: {
      "/jokes/random": { get: { operationId: "randomJoke", summary: "A random joke" } },
      "/users/{id}": { get: { operationId: "getUser", parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }] } },
      "/me": { get: { operationId: "me", security: [{ key: [] }] } },
      "/jokes": { post: { operationId: "createJoke" } },
    },
    components: { securitySchemes: { key: { type: "apiKey", in: "header", name: "X-Key" } } },
  });
  it("keeps only read operations", () => {
    expect(spec.baseUrl).toBe("https://api.demo.dev/v1");
    expect(spec.ops.map((o) => o.operationId).sort()).toEqual(["getUser", "me", "randomJoke"]);
  });
  it("marks operations that need an account", () => {
    expect(spec.ops.find((o) => o.operationId === "me")?.blocker).toBeTruthy();
    expect(spec.ops.find((o) => o.operationId === "randomJoke")?.blocker).toBeNull();
  });
  it("never guesses record IDs", () => {
    expect(sampleInputs(spec.ops.find((o) => o.operationId === "getUser")!)).toBeNull();
    expect(sampleInputs(spec.ops.find((o) => o.operationId === "randomJoke")!)).toEqual({});
  });
});

describe("site agent: quality rules", () => {
  it("rejects template server addresses", () => {
    expect(PLACEHOLDER_HOST.test("your-domain.atlassian.net")).toBe(true);
    expect(PLACEHOLDER_HOST.test("api.example.com")).toBe(true);
    expect(PLACEHOLDER_HOST.test("api.weather.gov")).toBe(false);
  });
  it("skips housekeeping endpoints", () => {
    expect(LOW_VALUE_PATH.test("/events/v3/health")).toBe(true);
    expect(LOW_VALUE_PATH.test("/")).toBe(true);
    expect(LOW_VALUE_PATH.test("/countries")).toBe(false);
  });
});
