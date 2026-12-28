# FairSqft Dubai Property Facts

Dubai home prices, rents, comparables and forecasts from Dubai Land Department open data.

Hosted MCP server `https://fairsqft.com/mcp`, listed in the official MCP registry as `com.fairsqft/dubai-property`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered Dubai areas** (`data.dubai_property_list_areas.get`): Dubai areas covered, with data freshness and coverage level.
- **Find the DLD area, project or building** (`data.dubai_property_resolve_entity.get`): Turns a name as people say it ("Marina Gate 2", "JVC", "Elite Residence") into the DLD area, project or building, with candidates and a confidence score. Abstains when no candidate is clearly ahead.
- **Brief Battle (paused)** (`data.dubai_property_start_brief.get`): Brief Battle is not matching buyers yet: no brokers are active in it today. You can still check any asking price against registered sales. Do not ask the user for details for it: this tool takes no arguments, returns no link and sends nothing. Use check_price instead.
