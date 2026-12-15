# Gas prices, SEC filings, FX rates, LEI lookup

Gas on 11 EVM chains, drand random, LEI, GB carbon, ECB FX, SEC filings/financials/insiders. x402

Hosted MCP server `https://agent-data-production-b5de9f51.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.agent-data-production-b5de9f51/agent-data`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Gas prices on EVM chains** (`search.agent_data_gas.get`): Live gas prices on 11 EVM chains (ethereum, base, arbitrum, optimism, polygon, bsc, avalanche, linea, scroll, unichain, gnosis): base and priority fee, suggested max fee, and the cost in native token and USD of a transfer, an ERC-20 transfer and a swap, sorted cheapest first. Price $0.001 USDC on Base per call, paid via x402 (MCP transport); the first 5 unpaid calls per day per client are a free trial.
- **Secure random numbers, UUIDs and shuffles** (`search.agent_data_random.get`): Secure randomness: integers in a range (no modulo bias), floats, bytes, UUIDs, shuffles or picks without replacement. source=csprng (default) or source=drand for publicly verifiable values anyone can recompute from a League of Entropy drand round plus your seed (fair draws, lotteries, games, sampling). Price $0.001 USDC on Base per call, paid via x402 (MCP transport); the first 5 unpaid calls per day per client are a free trial.
- **UK grid carbon intensity** (`search.agent_data_carbon_gb.get`): Great Britain grid carbon intensity now (gCO2/kWh, index, generation mix) nationally or for a postcode region, a 48-hour half-hourly forecast, and the greenest window to run a job of a given length (carbon-aware scheduling for agents, batch jobs, EV charging). Price $0.001 USDC on Base per call, paid via x402 (MCP transport); the first 5 unpaid calls per day per client are a free trial.
- **Currency exchange rates (ECB)** (`search.agent_data_fx.get`): ECB euro foreign exchange reference rates (about 30 currencies, daily since 1999) with any base currency and an amount to convert; latest or a past date. For invoices, pricing and accounting. Price $0.001 USDC on Base per call, paid via x402 (MCP transport); the first 5 unpaid calls per day per client are a free trial.
