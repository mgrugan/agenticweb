# Vesuna

Check AI job budgets, simulate a market brief and inspect Vesuna build evidence. Read-only.

Hosted MCP server `https://vesuna.app/mcp`, listed in the official MCP registry as `app.vesuna/vesuna`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **check_job_budget** (`tools.vesuna_check_job_budget.get`): Preview one request against a caller-supplied budget in microUSD (1 USD = 1000000). No reservation or authorization. Include unsettled holds.
- **simulate_market_brief** (`tools.vesuna_simulate_market_brief.get`): Replay the Vesuna example locally in microUSD using fixed simulated prices. Compare 500000 with 530000. No real calls or charges.
- **get_build_evidence** (`tools.vesuna_get_build_evidence.get`): Read the public Vesuna build report or a specific case such as C01. Local integration evidence, not production usage.
