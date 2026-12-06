# CNC Compass

Search reviewed Chinese CNC machining suppliers, with each fact linked to its source page.

Hosted MCP server `https://cnccompass.com/mcp`, listed in the official MCP registry as `com.cnccompass/suppliers`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search CNC Compass suppliers** (`search.suppliers_search_suppliers.search`): Search published CNC Compass supplier records with a natural-language sourcing brief. Returns the normalized brief, the fields the brief did not state, matched suppliers with match reasons and source evidence, the filters applied with record counts, and paging fields (offset, limit, has_more). A brief with no recognisable process, material, finish, certification, or location returns no records and a follow-up question instead of the whole index. A stated certification (ISO 9001, IATF 16949, ISO 13485, AS9100, ISO 14001, ISO 45001, RoHS) returns only suppliers whose listing shows it. `query` is
- **List CNC Compass search filters** (`search.suppliers_list_facets.get`): List the values search_suppliers can filter on, with how many published suppliers declare each. Fields are process, material, finish, certification, and location; pass `field` for one of them. Each value has a stable `key`, a display `label`, a `records` count, and `implies` (broader keys a narrower one also matches, such as aluminum-6061 implying aluminum). Pass a label or key as the matching optional argument of search_suppliers. Locations are the city and province words that at least three supplier addresses share, most common first; `omitted_values` counts the rarer ones, which search_supp
