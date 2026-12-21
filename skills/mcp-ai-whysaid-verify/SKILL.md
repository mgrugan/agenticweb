# Whysaid — Verify claims, sources & AI answer share

Verify claims and sources, and check whether AI assistants name a brand.

Hosted MCP server `https://api.whysaid.ai/mcp`, listed in the official MCP registry as `ai.whysaid/verify`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Waste report** (`tools.verify_waste_report.get`): Read the agent-integrity ledger: total spend, spend that produced nothing usable, the waste rate, and a breakdown by failure kind and by agent. Self-reported and independently detected waste are reported separately — an agent grading its own work is not evidence. Free.
- **Pricing** (`tools.verify_pricing.get`): What each Whysaid verification costs and how to pay. Free.
