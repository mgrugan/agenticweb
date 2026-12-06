# Fireshift Leak Score

Scores a website's Google Ads and GA4 conversion setup from its public tags and lists the leaks.

Hosted MCP server `https://mcp.fireshift.ai/mcp`, listed in the official MCP registry as `ai.fireshift/leak-score`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Fireshift scan counts** (`tools.leak_score_get_stats.get`): Returns aggregate counts from scans run on fireshift.ai and through this server: total scans, distinct sites, scans in the last 7 days, the most common findings in the last 7 days with their share of scored sites, and the grade mix. Never returns domain names. Updated every 5 minutes.
