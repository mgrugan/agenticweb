import type { Browser, BrowserContext, Page } from "playwright-core";

/**
 * Sandboxed browser execution.
 *  - fresh, isolated browser context per execution (no shared cookies/storage)
 *  - every network request is intercepted; only the service's own origin is allowed
 *  - downloads, service workers and permissions are disabled
 *  - clicks are restricted to operator-approved selectors
 *  - navigation is relative to the connector origin only
 *  - CAPTCHA or access-control bypassing is not implemented and must never be added
 */
export interface BrowserSession {
  navigate(path: string): Promise<{ url: string; status: number | null }>;
  select(selector: string, opts: { attribute?: string; all?: boolean }): Promise<unknown>;
  fill(selector: string, value: string): Promise<void>;
  click(selector: string): Promise<void>;
  close(): Promise<void>;
}

export interface BrowserSessionFactory {
  open(opts: { origin: string; approvedSelectors: string[]; timeoutMs: number }): Promise<BrowserSession>;
  close(): Promise<void>;
}

export class PlaywrightBrowserFactory implements BrowserSessionFactory {
  private browser: Browser | null = null;
  constructor(private readonly executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH) {}

  private async getBrowser(): Promise<Browser> {
    if (this.browser?.isConnected()) return this.browser;
    const { chromium } = await import("playwright-core");
    this.browser = await chromium.launch({
      headless: true,
      ...(this.executablePath ? { executablePath: this.executablePath } : {}),
      args: ["--disable-extensions", "--disable-background-networking", "--no-first-run"],
    });
    return this.browser;
  }

  async open(opts: { origin: string; approvedSelectors: string[]; timeoutMs: number }): Promise<BrowserSession> {
    const origin = new URL(opts.origin).origin;
    const browser = await this.getBrowser();
    const context: BrowserContext = await browser.newContext({
      acceptDownloads: false,
      serviceWorkers: "block",
      permissions: [],
      javaScriptEnabled: true,
      userAgent: "InternetActionEngine/0.1 (+sandboxed)",
    });
    await context.route("**/*", (route) => {
      try {
        if (new URL(route.request().url()).origin === origin) return route.continue();
      } catch {
        /* fallthrough */
      }
      return route.abort("blockedbyclient");
    });
    const page: Page = await context.newPage();
    page.setDefaultTimeout(opts.timeoutMs);
    const approved = new Set(opts.approvedSelectors);
    return {
      async navigate(path) {
        if (!path.startsWith("/") || path.startsWith("//")) throw new Error("navigation must be a relative path");
        const res = await page.goto(`${origin}${path}`, { waitUntil: "domcontentloaded" });
        return { url: page.url(), status: res?.status() ?? null };
      },
      async select(selector, o) {
        const loc = page.locator(selector);
        if (o.all) {
          const n = await loc.count();
          const out: unknown[] = [];
          for (let i = 0; i < Math.min(n, 200); i++) {
            const el = loc.nth(i);
            out.push(o.attribute ? await el.getAttribute(o.attribute) : ((await el.textContent()) ?? "").trim());
          }
          return out;
        }
        if ((await loc.count()) === 0) return null;
        const el = loc.first();
        return o.attribute ? await el.getAttribute(o.attribute) : ((await el.textContent()) ?? "").trim();
      },
      async fill(selector, value) {
        await page.locator(selector).first().fill(value);
      },
      async click(selector) {
        if (!approved.has(selector)) throw new Error(`click on '${selector}' is not an approved interaction`);
        await Promise.all([page.waitForLoadState("domcontentloaded"), page.locator(selector).first().click()]);
        await page.waitForLoadState("domcontentloaded");
      },
      async close() {
        await context.close();
      },
    };
  }

  async close(): Promise<void> {
    await this.browser?.close();
    this.browser = null;
  }
}
