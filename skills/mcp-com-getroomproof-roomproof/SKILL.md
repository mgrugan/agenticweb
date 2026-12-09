# Roomproof

Room planning to scale from your AI: it places furniture, Roomproof checks walkways and door swings.

Hosted MCP server `https://getroomproof.com/mcp`, listed in the official MCP registry as `com.getroomproof/roomproof`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Show catalog** (`tools.roomproof_show_catalog.get`): Free, no key. Lists every piece Roomproof knows: catalog id (ASCII slug, copy it exactly), display name, width_mm, depth_mm, group. Call it with no group first. Custom pieces (name plus width_mm and depth_mm, e.g. from read_product) do not need the catalog.
