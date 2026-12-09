# Site Check

Public website health scan, AI-crawler and structured-data readiness, and a local presence score.

Hosted MCP server `https://mcp.modernmustardseed.com/site-check`, listed in the official MCP registry as `com.modernmustardseed/site-check`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain a check** (`data.site_check_explain_check.get`): Explain one Site Check check by its id (as returned by scan_website): what it measures, the pass and fail thresholds, why it matters, how to fix it, and the typical effort. Static reference, no network access.
