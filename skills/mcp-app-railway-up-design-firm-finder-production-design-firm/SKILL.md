# Architect & Interior Designer Firm Search (100k US firms)

Find US architecture and interior design firms by city, ZIP, radius or name, with websites; dedupe

Hosted MCP server `https://design-firm-finder-production.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.design-firm-finder-production/design-firm-finder`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Count design firms by state or city** (`search.design_firm_finder_design_firms_stats.get`): Market sizing: counts of design firms by lane for the whole US grouped by state, or for one state grouped by city. Price $0.002 USDC on Base per call, paid via x402 (MCP transport); the first 5 unpaid calls per day per client are a free trial.
