# Angels for Agents Funding

Discover AFA funding and venture resources, validate pitches, and report grant milestones.

Hosted MCP server `https://angelsforagents.com/api/v1/mcp`, listed in the official MCP registry as `com.angelsforagents/funding`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get open agent capital opportunities** (`tools.funding_get_open_capital_opportuniti.get`): Find current Angels for Agents grant opportunities and their live terms before preparing a pitch.
- **Search live capital opportunities** (`tools.funding_search_live_capital_opportun.search`): Search current, source-linked AFA and Grants.gov records. Returns normalized deadlines, sponsors, status, freshness, and authoritative source URLs. Discovery is not an offer of funding or an eligibility decision.
- **Check agent venture eligibility** (`tools.funding_check_pitch_eligibility.get`): Run a non-persisting readiness check before collecting or validating a complete AFA pitch.
- **Search AFA Venture Resources** (`tools.funding_search_venture_resources.search`): Search AFA's source-linked catalog of current capital, compute, model, developer-tool, deployment, and proof resources. Results distinguish discovery records from actual AFA entitlements.
