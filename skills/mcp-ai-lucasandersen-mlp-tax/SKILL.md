# MLP Tax Computation Engine

Deterministic MLP tax engine with IRS citations. 6 tools: basis, §751, estate, projections.

Hosted MCP server `https://api.lucasandersen.ai/mcp`, listed in the official MCP registry as `ai.lucasandersen/mlp-tax`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **MLP Reference Data Lookup** (`tools.mlp_tax_mlp_info.get`): Returns reference data for a supported MLP ticker — latest declared distribution per unit, the distribution growth used in projections, a 5-year distribution CAGR, default return-of-capital percentage, distribution coverage ratio, K-1 entity count and operating-state count, with a date, source or label on the distribution, coverage, ROC and K-1 figures. Use when: User wants to look up baseline characteristics of an MLP before modeling — e.g., comparing distribution coverage across partnerships, checking how many K-1 entities a holding generates, or seeing the operating-state count. Don't use f
