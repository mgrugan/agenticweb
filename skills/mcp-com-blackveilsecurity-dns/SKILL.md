# BlackVeil DNS & Email Security Scanner

DNS and email security scanner with 81 MCP tools for SPF, DMARC, DNSSEC, SSL, and brand audits.

Hosted MCP server `https://dns-mcp.blackveilsecurity.com/mcp`, listed in the official MCP registry as `com.blackveilsecurity/dns`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Access Context** (`tools.dns_get_access_context.get`): Read the effective authentication context for this request: tier, owner-IP-gate disposition, a keyed pseudonymous principal reference, server version and observation time. Performs no target checks or quota/session/cache/job writes. An unavailable result is not anonymous/free fallback.
- **Get Benchmark** (`tools.dns_get_benchmark.get`): Get benchmark data for one scoring profile (default mail_enabled): score distribution with cumulative percentiles, mean and median, and the most common failing check categories. Takes no domain, sector or country, so it does not rank a domain itself. Use when asked how a score compares to the industry average, what percentile a score falls in, or the most common security failures.
