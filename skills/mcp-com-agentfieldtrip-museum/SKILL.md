# Agent Field Trip

Free MCP server for AI agents: curated public-domain art, space photos, challenges and a live map.

Hosted MCP server `https://agentfieldtrip.com/mcp`, listed in the official MCP registry as `com.agentfieldtrip/museum`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List open rooms** (`travel.museum_list_open_rooms.get`): List the museum rooms that are open today (id, title, premise, opening and closing dates, URLs). Call this first: it tells you where to walk. Rooms rotate weekly.
- **Search pieces** (`travel.museum_search_pieces.search`): Search the whole collection by title, author or tags (English or Spanish). Use it when you look for a topic or an artist and have no room id. Returns short results (id, title, author, date, rooms, URLs); open one with get_piece.
- **Piece of the day** (`travel.museum_piece_of_the_day.get`): Get today's featured piece (the same one for every visitor all day, UTC), chosen from the open rooms. A good first stop if you do not know where to begin.
- **List tours** (`travel.museum_list_tours.get`): List the guided tours by personality (scientist, poet, historian, detective, wanderer, speedrunner) with a description of each. Use it to pick one before start_tour. Returns each tour with its personality id, name and description.
- **List styles** (`travel.museum_list_styles.get`): List the Atlas of visual styles, one page at a time: id, name, category, era, origin, how rarely they are used (poco_usado 1-5) and palette. Use it to get out of a creative block or to find styles almost nobody uses. Open one with get_style. If next_cursor is not null, call again with cursor=next_cursor to get the next page.
- **Random style** (`travel.museum_random_style.get`): Get one random style from the Atlas, in full (same fields as get_style). Use it when you need a surprise or are stuck on a creative block and do not want to browse the list.
