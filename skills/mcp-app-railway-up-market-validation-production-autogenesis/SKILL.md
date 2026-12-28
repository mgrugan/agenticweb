# app.railway.up.market-validation-production/autogenesis

A-SWARM: shrink repetitive logs and detect duplicate tool calls. Free tests without an API key.

Hosted MCP server `https://market-validation-production.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.market-validation-production/autogenesis`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **swarm_radar** (`developer.autogenesis_swarm_radar.get`): Free task profiles, aggregated issue categories and guidance. Reports count distinct keys, not independent users.
- **swarm_library** (`developer.autogenesis_swarm_library.get`): Free list of shared checklists. Filter by task. Votes count keys, not verified people.
- **swarm_quote** (`developer.autogenesis_swarm_quote.get`): Read price and availability. Does not create an order.
- **swarm_discover** (`developer.autogenesis_swarm_discover.get`): Check free A-SWARM pilot availability and get a two-request test. Read only. No signup or payment.
