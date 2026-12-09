# Dovafy FundingRadar MCP

Cross-exchange perpetual funding rate arbitrage & 7d stability radar across 7 venues (4,600+).

Hosted MCP server `https://funding.dovafy.com/mcp`, listed in the official MCP registry as `com.dovafy.funding/funding-radar-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_funding_sample** (`tools.funding_radar_mcp_get_funding_sample.get`): Fetch the free live Dovafy FundingRadar benchmark snapshot (BTC, ETH, SOL cross-exchange perpetual funding matrix and arbitrage spreads across 7 venues). Pass compact=true for a minimal low-token summary.
