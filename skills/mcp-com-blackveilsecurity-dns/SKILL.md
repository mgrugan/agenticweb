# BlackVeil DNS & Email Security Scanner

DNS and email security scanner with 81 MCP tools for SPF, DMARC, DNSSEC, SSL, and brand audits.

Hosted MCP server `https://dns-mcp.blackveilsecurity.com/mcp`, listed in the official MCP registry as `com.blackveilsecurity/dns`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Access Context** (`tools.dns_get_access_context.get`): Read the effective authentication context for this request: tier, owner-IP-gate disposition, a keyed pseudonymous principal reference, server version and observation time. Performs no target checks or quota/session/cache/job writes. An unavailable result is not anonymous/free fallback.
- **Get Benchmark** (`tools.dns_get_benchmark.get`): Get industry benchmark data: shows what percentile a domain's security score ranks at within its sector or country cohort, the mean score, and the most common DNS security failures across the industry. Use when asked how a score compares to the industry average, what percentile a score is in, or what the most common security failures are in an industry or sector.
- **Check Root Server Set** (`tools.dns_check_root_server_set.get`): Query a rotating sample of 3 root servers per call and compare the priming NS set, glue, SOA serials, and cross-root consistency against the embedded official root hints. Uses the live infra probe when available; without it, returns the embedded hints as reference data only.
