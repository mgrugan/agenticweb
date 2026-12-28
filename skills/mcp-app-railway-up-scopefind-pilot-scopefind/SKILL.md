# app.railway.up.scopefind-pilot/scopefind

Compare residential interior rendering providers for US studios and prepare quote requests.

Hosted MCP server `https://scopefind-pilot.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.scopefind-pilot/scopefind`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **free_room_layouts** (`tools.scopefind_free_room_layouts.get`): Read a single owner-supplied US household offer for two free layout options for one room. No 3D, no submission.
- **search_text** (`tools.scopefind_search_text.search`): Find free room layouts for US households or search a short English or Russian residential interior rendering brief. Use instead of structured search for plain language, e.g. "Kitchen rendering 1 room 2 views $400". Returns parsed constraints, assumptions and separate package, estimate and inquiry lists or needs_input with a question. Check interpretation before recommending. Read-only and repeatable. Never send names, contact details or files.
