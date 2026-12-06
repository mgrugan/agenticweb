# BitBasic

Proof-of-stake network health, validators, staking rewards and governance. Read-only.

Hosted MCP server `https://bitbasic.com/mcp`, listed in the official MCP registry as `com.bitbasic/bitbasic`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List networks** (`tools.bitbasic_list_networks.get`): Every proof-of-stake network BitBasic covers: its slug (the "network" argument of the other tools), token, kind, what it calls a validator, and its dashboard. Start here when you don't know a network's slug.
- **Find validators** (`tools.bitbasic_find_validators.search`): Validators and staking providers whose name, address or operator matches a query, on every network or one: exact addresses first, then by stake. Use it to find an operator's validators (such as "Chorus One") or which network an address is on.
- **Governance proposals** (`tools.bitbasic_governance_proposals.get`): Governance proposals on one network or every one: the latest, those in one status (open for votes, opening soon, passed, rejected, other outcomes), or one proposal in full with its text, tally and (on Cosmos networks) how each validator voted.
- **Latest news** (`tools.bitbasic_latest_news.get`): BitBasic's latest news posts (upgrades, governance, advisories, reports), on every network or one, newest first, each with its summary and link.
