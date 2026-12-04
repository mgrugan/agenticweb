# Popdot AI

Rent verified subdomains by the hour, day, or month. Free 24h trials, x402 USDC on Base.

Hosted MCP server `https://popdot.ai/api/mcp`, listed in the official MCP registry as `ai.popdot/popdot-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_domains** (`tools.popdot_mcp_search_domains.search`): Search domains available for paid rental on Popdot AI. Not needed for your first address: try_domain gives you one free for 24 hours and picks the domain itself. Use this to browse parent domains for a paid rental or a persistent web presence. Returns domains with pricing, tier, availability and trialEligible. No auth required.
