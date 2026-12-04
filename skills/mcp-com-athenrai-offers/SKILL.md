# Athenrai

Retailer offers that work for AI shopping agents, read daily from each store's own site, with proof.

Hosted MCP server `https://mcp.athenrai.com/mcp`, listed in the official MCP registry as `com.athenrai/offers`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered stores** (`shopping.offers_list_covered_stores.get`): List the online stores Athenrai covers, with coverage status, last observation time and offer counts. Call this first to learn which store domains are supported.
