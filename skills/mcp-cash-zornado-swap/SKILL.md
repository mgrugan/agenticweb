# Zornado Crypto Swap (Monero, Zcash, Hyperliquid)

Keyless XMR, ZEC, UZEC, BTC, ETH, SOL, TRX, USDT & USDC swaps (0% <= $100, 20% ZEC share, NKIP-01).

Hosted MCP server `https://zornado.cash/mcp`, listed in the official MCP registry as `cash.zornado/swap`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Swap Pairs & Live Availability** (`finance.swap_zornado_status.get`): Check live Zornado swap availability, reference USD prices, referral terms (20% ZEC share), and supported cross-chain pairs across BTC, ETH, SOL, XMR, USDC, USDT, shielded ZEC (Orchard u1), and Hyperliquid UZEC. Filter by fromAsset, toAsset, or network to keep results compact.
