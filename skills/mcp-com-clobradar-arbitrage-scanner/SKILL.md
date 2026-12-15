# CLOB Radar Arbitrage Scanner — Polymarket vs Kalshi & NegRisk

4-tool Arbitrage MCP ($0.005): Polymarket vs Kalshi fee-adjusted net arb & NegRisk Convert scan.

Hosted MCP server `https://api.clobradar.com/mcp/arbitrage`, listed in the official MCP registry as `com.clobradar/arbitrage-scanner`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Polymarket CLOB Reward Telemetry Summary** (`tools.arbitrage_scanner_get_telemetry_summary.get`): Fetch the free ($0) 15-minute Polymarket CLOB liquidity-reward universe census, rank bands, fee-regime histograms, and 3 delayed exemplar pools.
- **Claim Free 3-Call Sandbox Trial Key ($0 — No Wallet Required)** (`tools.arbitrage_scanner_claim_free_trial_key.get`): Mints an instant free 3-call cyr_live_* Bearer API key (1 per IP/24h, zero wallet required) so you can run 3 live paid micro-probe, Weather 2.0, Ornn GPU, or Polymarket/Kalshi arbitrage calls immediately before upgrading to a $0.10 1h or $0.49 24h pass.
