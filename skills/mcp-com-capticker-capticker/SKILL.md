# CapTicker

Crypto prices from 56 exchanges, why each coin moved, whale positions, liquidations and ETF flows.

Hosted MCP server `https://capticker.com/mcp`, listed in the official MCP registry as `com.capticker/capticker`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ready-made market answers** (`finance.capticker_market_brief.get`): Live answers (recomputed every 30s) to the questions people ask first: what is the market doing today, why is it up/down, are altcoins beating Bitcoin, which sectors lead, what is unusual, what are leveraged traders doing, are ETFs buying. Each answer has a verdict, tone, reading, evidence with sources, and how the verdict changed over the last 24h.
- **Market view** (`finance.capticker_market_view.get`): Today's market regime (Strong/Weak/Mixed/Conflicted) with answers to: good day for risk? strong or weak? what deserves attention? what confirms? what would invalidate it? Includes every signal with source and age, and the public track record of past views.
- **List coins** (`finance.capticker_list_coins.get`): Coins ranked by market cap, 24h volume or 24h change. Use to find top gainers/losers or the largest coins.
- **Run a calculation** (`finance.capticker_run_calculation.get`): Deterministic calculations: reconstruct (a move from percentages), compare (two coins over a window, USD or BTC), peers (coin vs sector/similar/top100), breadth (how many coins rose per window), event (before/after a timestamp).
- **Funding rates** (`finance.capticker_funding_rates.get`): Perpetual funding across 8 venues, annualised so hourly and 8-hourly venues compare. Market average, crowded longs/shorts, cross-venue gaps, and per-coin rates.
- **Liquidations** (`finance.capticker_liquidations.get`): Binance liquidations in the last 24h: totals by side, hourly, by coin, largest. A floor, not a market total.
