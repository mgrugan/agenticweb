# EpochRail PIT Data Hub

Signed PIT diffs for ClinicalTrials, ATS hiring (2,200+ cos), SAM.gov, FDA/SEC & MCP trust.

Hosted MCP server `https://mcp.epochrail.com/mcp`, listed in the official MCP registry as `com.epochrail/pit-data-hub`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get PIT Data Hub Stats** (`data.pit_data_hub_get_hub_stats.get`): Get live Point-in-Time (PIT) Data Hub statistics: indexed records by source, entity cross-walk count, x402 settlement telemetry, and latest Cron run status per source.
- **Search Canonical Entities** (`data.pit_data_hub_search_entities.search`): Search canonical companies, sponsors, and organizations in the Corporate & Regulatory Entity Cross-Walk Graph using FTS5.
- **Get Company Cross-Feed Signals** (`data.pit_data_hub_get_company_cross_signals.get`): Fetch a unified cross-feed Point-in-Time signal timeline for any company or stock ticker, merging ATS hiring velocity, SEC Form 4/8-K catalysts, OpenFDA safety label diffs, ClinicalTrials.gov protocol diffs, and SAM.gov contracts.
- **Get ClinicalTrials Protocol Diffs** (`data.pit_data_hub_get_trial_diffs.get`): Query Point-in-Time (PIT) ClinicalTrials.gov change events: primary completion date delays/pull-forwards, status changes, enrollment shifts, endpoint edits, eligibility and sponsor changes. Baseline index rows (newly indexed studies) are excluded unless includeBaseline=true. If nothing matches, the window widens to 30 days and a note explains.
- **Get ATS Hiring Velocity Signals** (`data.pit_data_hub_get_ats_signals.get`): Query Point-in-Time (PIT) ATS workforce hiring-velocity signals across 2,200+ Greenhouse, Lever, and Ashby companies: hiring surges, freezes, 45+ day stale/ghost-job spikes, salary-band shifts, and ATS migrations.
- **Get Agent Trust Diffs** (`data.pit_data_hub_get_agent_trust_diffs.get`): Query Point-in-Time (PIT) security & reliability events across Official MCP Registry and Coinbase x402 Bazaar endpoints: tool-poisoning detections, silent schema changes, x402 payTo swaps, price spikes, and downtime.
