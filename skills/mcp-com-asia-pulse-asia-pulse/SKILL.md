# Asia Pulse

Korea & Japan market records for agents. x402 payment inside MCP, Base USDC.

Hosted MCP server `https://asia-pulse.com/mcp`, listed in the official MCP registry as `com.asia-pulse/asia-pulse`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Catalog** (`tools.asia_pulse_catalog.get`): Lists every Asia Pulse data product with its price in USD, its HTTPS endpoint and MCP tool name, and the x402 payment networks (Base USDC, X Layer USD₮0). Free, no arguments. Call this first to choose a product.
- **Verify records** (`tools.asia_pulse_verify.get`): Returns the SHA-256 hashes of our daily sealed product snapshots and the X Layer transactions that anchor them, for the last N days (days: 1 to 30, default 30), so you can check that a past response was not changed later. Free.
- **Brief preview** (`tools.asia_pulse_brief_preview.get`): Story titles and linked companies from the latest Korea attention brief. Free.
