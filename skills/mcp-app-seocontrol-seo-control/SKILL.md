# SEO Control

Free SEO check of a site's home page, SEO rule explanations and Google ranking update dates.

Hosted MCP server `https://seocontrol.app/mcp/v1`, listed in the official MCP registry as `app.seocontrol/seo-control`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Confirmed Google Search updates** (`tools.seo_control_google_updates.get`): List confirmed Google Search ranking updates (core, spam, reviews and others) and ranking or serving incidents with start and end dates, type and whether each is still running, from the SEO Control catalog of Google's official status page. Optional since date (YYYY-MM-DD); by default the last 12 months, newest first, at most 40.
