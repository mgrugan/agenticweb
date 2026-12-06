# ListHelm

Read-only facts, pricing, integrations, guides and comparisons for ListHelm (listhelm.com).

Hosted MCP server `https://listhelm.com/mcp`, listed in the official MCP registry as `com.listhelm/listhelm`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ListHelm facts** (`tools.listhelm_get_product_facts.get`): Who and what ListHelm is: names, company, founding year, description, who it is for, features and official links.
- **ListHelm pricing** (`tools.listhelm_get_pricing.get`): Every ListHelm plan with its regular price, managed listings, AI photo credits and extra-listing price, what every plan includes, billing terms and the current offer.
- **ListHelm integrations** (`tools.listhelm_list_integrations.get`): The marketplaces and systems ListHelm connects to, by group. Optionally filter by group or by name.
- **Search ListHelm guides** (`tools.listhelm_search_guides.search`): Keyword search over the titles and descriptions of ListHelm's guides for resellers and liquidation operators. Returns matching guides with their slugs; read one with get_guide.
- **Read a ListHelm guide** (`tools.listhelm_get_guide.get`): The full text of one guide, in Markdown, with the page address to cite.
- **Compare ListHelm with another tool** (`tools.listhelm_compare_with.get`): How ListHelm compares with another listing tool: the verdict at a glance, where they differ and who each suits, with the day the other tool's facts were checked on its own site.
