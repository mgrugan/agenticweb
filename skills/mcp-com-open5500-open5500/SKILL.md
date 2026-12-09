# Open5500

Form 5500 carriers, brokers, commissions and premiums for benefits brokers. Full results with a key.

Hosted MCP server `https://www.open5500.com/mcp`, listed in the official MCP registry as `com.open5500/open5500`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search employers** (`tools.open5500_search_employers.search`): Find employers with Form 5500 health and welfare filings. All filters are optional and combine with AND. Returns up to 25 matches without a key (100 with one), largest first, with carriers, brokers, premium, comp rate, funding and renewal month. broker_of_record is the broker paid on medical or stop-loss contracts (null when none is); for self-funded employers medical_carriers is empty and insured_medical_carriers lists any insured carve-outs, since self-funded medical isn't on Schedule A. Union and multiple-employer plans are excluded unless include_union is true, and PEOs unless include_peo 
- **Get comp and premium benchmarks** (`tools.open5500_get_benchmarks.get`): Broker comp-rate benchmarks (median, 25th and 75th percentile of commissions + fees as a share of premium) and median premium per covered life per month, by line of coverage and group size.
