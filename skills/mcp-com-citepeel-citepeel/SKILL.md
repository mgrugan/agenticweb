# CitePeel GEO & AI Citation MCP

Audit no-JS SSR pricing, AI crawler rules, /llms.txt, AI-404s, consensus & 50 AI-cited pages.

Hosted MCP server `https://citepeel.com/mcp`, listed in the official MCP registry as `com.citepeel/citepeel`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Audited Commercial Pages** (`tools.citepeel_list_cited_pages.get`): Queries CitePeel’s audited leaderboard dataset of commercial pages and returns public-safe technical summary rows (vertical, buyer query, SSR word count, AI bot allowlist, AI-404 gaps, why_cited, gap_caught). Never returns paid teardown chapters.
