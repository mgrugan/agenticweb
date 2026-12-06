# app.botnotice/mcp

AI disclosure laws by business and state, each law in full, and a website AI-notice check.

Hosted MCP server `https://botnotice.app/mcp`, listed in the official MCP registry as `app.botnotice/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List laws in the BotNotice library** (`tools.mcp_list_tracked_laws.get`): Lists laws in the BotNotice library that match the filters given.
- **Laws in the library matching a business's uses and places** (`tools.mcp_laws_for_business.get`): Lists laws in the BotNotice library whose summaries name the uses and places given, with what each says and its sources. General information about laws BotNotice tracks. Not a determination that any law applies to anyone.
- **List the tracked AI disclosure laws** (`tools.mcp_list_laws.get`): Every AI disclosure law BotNotice tracks (U.S. states, federal, EU, UK), with status and effective date, optionally filtered. Also the pending bills.
