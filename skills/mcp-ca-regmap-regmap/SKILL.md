# RegMap Canada

Canadian internal trade barriers, licence moves, reform scoreboard and regulations, with sources.

Hosted MCP server `https://regmap.ca/mcp`, listed in the official MCP registry as `ca.regmap/regmap`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Move a licensed occupation to another province** (`tools.regmap_licence_move.get`): For a licensed occupation (e.g. registered nurse, practical nurse, electrician, teacher) moving to another province or territory: whether the licence is recognized, the regulator, steps, published fees, timeline, added requirements and posted CFTA exceptions, each tied to the regulator's own page, with the checked date and the regmap.ca URL to cite. Omit `to` for every destination at a glance; omit `occupation` to list what is covered.
- **Internal trade commitments scoreboard** (`tools.regmap_scoreboard.get`): Every published intergovernmental internal trade commitment against each of the 14 governments: done, in progress, missed or not committed, with deadlines and the official source per cell. Filter by jurisdiction for one government's record, or pass a commitment id for its full row.
- **Internal trade reform tracker** (`tools.regmap_reform_status.get`): Dated, officially sourced internal trade reforms since 2025 (laws passed or in force, regulations, agreements, exception removals, mutual recognition), filtered by jurisdiction, status or keyword, plus upcoming dates. Each event has its regmap.ca URL and official source.
- **Recent changes to the barrier inventory** (`tools.regmap_recent_changes.get`): What changed in RegMap's barrier inventory at recent refreshes: barriers added, amended, removed or restored.
