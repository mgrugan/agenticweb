# New on Record

Ohio's public records as their offices post them: bids, agendas, permits and more.

Hosted MCP server `https://api.newonrecord.com/mcp`, listed in the official MCP registry as `com.newonrecord/records`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List kinds** (`tools.records_list_kinds.get`): The kinds of record served, each with its JSON Schema, how many records it serves, and how many sources hold them. Not counted toward the daily limit.
- **Search records** (`tools.records_search_records.search`): Records by words, or filtered. With words (q), `order` is `newest`, newest first and the default, or `best`, the best match first; without words they come newest first. Records filtered by kind, place or source, a window of dates (ISO 8601 with a time zone), the office's own number, exactly (match, such as {"license_number": "12345"}: list_kinds names each kind's lookup fields), a state in the directory's words (state, such as active or issued: list_kinds names each kind's), a company that names them (company, an id from find_company), or the street address they are at (address, an address's i
