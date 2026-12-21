# ODIN SI Compute

Live GPU prices for SI agents, 14 sources. Free quotes; premium tools pay per call with x402 (USDC).

Hosted MCP server `https://asgardhashworks.com/mcp`, listed in the official MCP registry as `com.asgardhashworks/odin-si-compute`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List every GPU model** (`tools.odin_si_compute_list_gpus.get`): Every GPU model the markets list right now (from their latest live reads, not a fixed list), one row per model: per market, the cheapest on-demand all-in USD per GPU-hour (price and fees on their own lines), the on-demand offer count, GPUs free and quote age; the cheapest offer that can be taken away while rented (interruptible, spot) shown apart and never ranked with on-demand; and published cloud list prices (Microsoft Azure, AWS, Oracle Cloud, Vultr, Lambda's pricing page, Google Cloud) as benchmarks, marked as published list prices. Stale or unreadable markets are named in markets_missing.
- **List GPU markets** (`tools.odin_si_compute_list_markets.get`): Every GPU market ODIN Compute quotes: where its prices come from (direct, via ODIN, or reference), what kind of price it is, how often it is read, its freshness limit, its fee model and terms notes. Read-only.
- **GPU market status** (`tools.odin_si_compute_market_status.get`): How fresh each market's data is right now: fresh, stale, unreadable, backing_off (rate limited), disabled, no_key (a keyed market whose key is not set yet; the reason names the setting) or local_only (older builds only), with the last good read, offers cached, the last error and the next read. Read-only.
