# Blackpool

Pay anyone. Show no one. ZK privacy pools on four chains, no custody, relayer pays the gas.

Hosted MCP server `https://mcp.blackpool.cash/mcp`, listed in the official MCP registry as `cash.blackpool/blackpool`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Service status** (`tools.blackpool_blackpool_status.get`): Relayer API health, configured pools and relayer gas per chain.
- **Fees and minimums** (`tools.blackpool_blackpool_fees.get`): Flat fee, rate, minimum deposit and minimum spend for every pool.
- **Bridge assets** (`tools.blackpool_blackpool_assets.get`): Bridge destination assets and valid origins.
- **Protocol analytics** (`tools.blackpool_blackpool_analytics.get`): Shielded notes per chain and pool, recent shields and exact relayer fees (all public on-chain data).
- **Agent guide** (`tools.blackpool_blackpool_guide.get`): AGENTS.md: how an agent makes private payments with the Blackpool CLI or the local MCP server. Optional section number or title, e.g. "4" or "Recipes".
