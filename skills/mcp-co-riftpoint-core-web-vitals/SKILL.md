# Bulk PageSpeed & Core Web Vitals: Lighthouse

Run bulk Google PageSpeed Insights and Core Web Vitals (LCP, INP, CLS) Lighthouse audits via Apify.

Hosted MCP server `https://mcp.riftpoint.co/core-web-vitals`, listed in the official MCP registry as `co.riftpoint/core-web-vitals`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_core_web_vitals_sample** (`tools.core_web_vitals_get_core_web_vitals_sample.get`): CACHED SAMPLE ONLY: returns a cached Dec 20, 2026 (2026-12-20) Core Web Vitals / Lighthouse benchmark sample of 30 developer, AI & SaaS domains. No live Lighthouse runs in this free preview (Cloudflare Workers cannot run headless Chromium). For live mobile/desktop Lighthouse audits use https://mcp.apify.com/?actors=riftpoint_002/core-web-vitals (Apify Actor: https://apify.com/riftpoint_002/core-web-vitals).
