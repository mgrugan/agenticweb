# BidBud Estimating

Home-improvement cost estimates, tier comparisons, quote checks and permit guidance for US homes.

Hosted MCP server `https://mcp.bidbudai.com/mcp`, listed in the official MCP registry as `com.bidbudai/estimating`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List supported services** (`tools.estimating_list_services.get`): List the home-improvement services BidBud can estimate, the quality tiers, accepted input ranges, and which services get metro-area or state labor pricing. When to use: first, when unsure whether a job is supported or which details to ask the homeowner for. Limits: US residential homes only; only the services listed here.
