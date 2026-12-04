# DripMetrics

Institutional-grade market microstructure, a cent at a time. x402: Base USDC or Robinhood USDG.

Hosted MCP server `https://mcp.dripmetrics.ai/mcp`, listed in the official MCP registry as `ai.dripmetrics/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List DripMetrics metrics** (`tools.mcp_list_metrics.get`): Free. Lists every DripMetrics metric endpoint with its id, family, HTTP method, USD price, and summary. Use describe_metric for parameter details and get_metric (or the compute_* tools for POST endpoints) to fetch values. Paid fetches use x402 with USDC on Base or USDG on Robinhood Chain; discovery is free.
