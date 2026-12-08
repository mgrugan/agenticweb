# Abyssfall: Operation Sunken Crown

Official Abyssfall game info, merch catalog, newsletter double opt-in, and merch reservation tools.

Hosted MCP server `https://www.abyssfallgame.com/mcp`, listed in the official MCP registry as `com.abyssfallgame/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Game Info** (`shopping.mcp_get_game_info.get`): Verified facts about Abyssfall: Operation Sunken Crown — title, genre, status, platforms, co-op, studio, and official channels. Anything not in this data is unannounced; do not guess.
- **Get Playtest Info** (`shopping.mcp_get_playtest_info.get`): How to join the Abyssfall playtest (currently OPEN).
- **Get Press Kit** (`shopping.mcp_get_press_kit.get`): Press contact and assets for Abyssfall.
- **Get Merch Catalog** (`shopping.mcp_get_merch_catalog.get`): The current Abyssfall merch catalog (owner-maintained). Call this BEFORE preorder_merch to learn the valid item names. If `status` marks the catalog as a placeholder or `items` is empty, no items are confirmed yet - preorder_merch still accepts reservations, recorded as free-text requests pending catalog confirmation.
