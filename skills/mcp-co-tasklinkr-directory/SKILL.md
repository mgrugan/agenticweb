# co.tasklinkr/directory

Find local businesses, check real availability, and book appointments through AI assistants.

Hosted MCP server `https://tasklinkr.co/mcp`, listed in the official MCP registry as `co.tasklinkr/directory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the TaskLinkr directory** (`media.directory_directory_search.search`): Search the TaskLinkr network of local businesses by service, category, and location. Returns only real directory records (LISTED, ungraded, unverified unless stated); never invents a business. Supports rewards_only (only verified rewards offers) and sort_by cash_back (amount descending, nulls last). Read-only; no authentication.
- **Search the TaskLinkr directory (alias)** (`media.directory_search_directory.search`): Alias of directory_search. Search the TaskLinkr network of local businesses by service, category, and location, with rewards_only filter and cash_back sort. Returns only real directory records; never invents a business. Read-only; no authentication.
