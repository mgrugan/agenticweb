# TT House TiBook

Check TT House rooms in Milpitas and request a direct booking via TiBook.

Hosted MCP server `https://booktthouse.com/api/assistant/mcp`, listed in the official MCP registry as `com.booktthouse/tibook`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the rooms** (`tools.tibook_list_rooms.get`): The house's rooms: room type (every room is a private room), bathroom type (own or shared), how many guests each fits, beds, amenities, photos, the nightly price range and any last-minute deal for tonight or the next two nights. Call this before choosing a room for a guest.
- **House information** (`tools.tibook_house_info.get`): House rules, the cancellation policy, check-in, location, and what past guests say. Use it to answer a guest's questions before or after they book.
