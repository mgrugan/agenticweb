import type { Browser } from "playwright-core";
import { USER_AGENT } from "@iae/integrations";
import { checkUrl } from "@iae/policy-engine";

/**
 * Render a documentation page that only shows its text after JavaScript runs.
 * Read-only: one page load, no clicks, no forms, no logins, no cookies kept. Same honest user agent as every
 * other request. Images, fonts and media are not downloaded. The caller checks robots.txt first; any
 * captcha or challenge page is simply returned as (useless) text, never worked around.
 */
let browser: Promise<Browser> | null = null;

function getBrowser(): Promise<Browser> {
  if (!browser) {
    browser = import("playwright-core").then(({ chromium }) =>
      chromium.launch({
        headless: true,
        ...(process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {}),
        args: ["--disable-extensions", "--disable-background-networking", "--no-first-run"],
      }),
    );
  }
  return browser;
}

export async function renderText(url: string, timeoutMs = 20_000): Promise<string> {
  const b = await getBrowser();
  const context = await b.newContext({ userAgent: USER_AGENT, acceptDownloads: false, serviceWorkers: "block", permissions: [], javaScriptEnabled: true });
  try {
    await context.route("**/*", async (route) => {
      const req = route.request();
      if (req.method() !== "GET" || ["image", "font", "media"].includes(req.resourceType())) return route.abort("blockedbyclient");
      // Same SSRF guard as plain fetches: public hosts only.
      const check = await checkUrl(req.url(), { allowedDomains: [new URL(req.url()).hostname], privateHostAllowlist: [] }).catch(() => ({ allowed: false }));
      return check.allowed ? route.continue() : route.abort("blockedbyclient");
    });
    const page = await context.newPage();
    page.setDefaultTimeout(timeoutMs);
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: timeoutMs });
    await page.waitForLoadState("networkidle", { timeout: 8_000 }).catch(() => undefined);
    // Runs in the page (string form so this package needn't include DOM types).
    return await page.evaluate<string>(`(() => {
      const links = [...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => h.startsWith("http")).slice(0, 150);
      return (document.body ? document.body.innerText : "") + "\\n\\nLinks:\\n" + links.join("\\n");
    })()`);
  } finally {
    await context.close().catch(() => undefined);
  }
}

export async function closeRenderer(): Promise<void> {
  if (browser) await (await browser).close().catch(() => undefined);
  browser = null;
}
