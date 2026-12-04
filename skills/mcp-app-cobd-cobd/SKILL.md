# cOBD

Your car's drives, fuel use and engine health from its OBD-II port. Explains any fault code.

Hosted MCP server `https://cobd.app/mcp`, listed in the official MCP registry as `app.cobd/cobd`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search fault codes** (`developer.cobd_search_fault_codes.search`): Find fault codes by the words in their name, such as "misfire cylinder 3", or look up one code.
- **About cOBD** (`developer.cobd_about_cobd.get`): What cOBD is, what it needs, the Free and Pro plans and where to start.
- **List news** (`developer.cobd_list_news.get`): The latest public posts, newest first.
