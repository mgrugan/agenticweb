# ck42x Hostile Traffic

Hostile traffic digest: bot fingerprints, hit counts by block. Paid, 190,000 sats (~$100).

Hosted MCP server `https://www.ck42x.com/api/v2/mcp`, listed in the official MCP registry as `com.ck42x/traffic`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Two-row traffic preview** (`tools.traffic_preview.get`): Free. Two of the hostile paths, two of the agent strings and one source block from the last 24 hours, plus the price of the full digest.
- **Live counters** (`tools.traffic_live_counters.get`): Free. Total requests, last-24h requests, distinct sources and hostile count for this host.
- **Hostile traffic digest** (`tools.traffic_traffic_digest.get`): Paid, satellite tier. Full 24h hostile-traffic report: every path, agent string and network block with counts. Returns an L402 challenge with a BOLT11 invoice when unpaid.
