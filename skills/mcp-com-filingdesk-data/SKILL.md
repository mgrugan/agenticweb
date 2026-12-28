# FilingDesk Data

US LLC filing fees, annual-report deadlines and naming-rule checks, from official state sources.

Hosted MCP server `https://filingdesk.com/api/mcp`, listed in the official MCP registry as `com.filingdesk/data`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare LLC costs across states** (`data.data_compare_llc_costs.get`): Ranks US states by LLC cost: the one-time formation fee, the recurring state fee, or the first-year total (formation plus any other state charges due around formation). Use when the user asks which state is cheapest to form or maintain an LLC in, or wants LLC costs compared across specific states. Covers all 50 states + DC. State fees only — registered-agent fees, service fees, and revenue-based taxes are excluded. Returns figures only, without source URLs; get_llc_fees returns a state's official sources.
- **List coverage** (`data.data_list_filing_states.get`): Lists FilingDesk's coverage: the states it files formations in today with all-in prices, the states its naming-rule screen supports, and fee/deadline data coverage (all 50 states + DC). Use when the user asks which states FilingDesk can file in, or before stating that FilingDesk can file in a particular state.
- **Compare state or entity-type options** (`data.data_compare_formation_options.get`): Returns fixed, factual tradeoffs for deciding WHERE to form (topic "state": the home state versus Wyoming, Delaware, and Nevada, including the cost of foreign-qualifying back into the home state) or WHAT entity type to use (topic "entity_type": LLC versus the S-corp tax election versus C-corp), plus a required disclaimer. Deliberately not a recommendation: the options are meant to be presented neutrally with the disclaimer, leaving the choice to the user. Use when the user asks which state to form in, whether to form out of state, or which entity type suits their business.
