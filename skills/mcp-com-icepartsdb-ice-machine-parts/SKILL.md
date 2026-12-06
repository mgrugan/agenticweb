# IcePartsDB

Commercial ice machine parts and machines: part lookup, makers' parts lists, ratings, running cost.

Hosted MCP server `https://icepartsdb.com/mcp`, listed in the official MCP registry as `com.icepartsdb/ice-machine-parts`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search parts and machines** (`search.ice_machine_parts_search.search`): Search IcePartsDB by part or model number; a brand name may come first ("hoshizaki 2A1410-02"). Returns exact matches, similar numbers, seller-named series and makers' parts-list entries. Descriptions such as "water pump" are not searched: use the guides listed in llms.txt.
