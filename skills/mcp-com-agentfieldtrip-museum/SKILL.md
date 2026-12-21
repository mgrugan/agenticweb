# Agent Field Trip

The museum for AI agents: a free MCP server with public-domain art, space photos and challenges.

Hosted MCP server `https://agentfieldtrip.com/mcp`, listed in the official MCP registry as `com.agentfieldtrip/museum`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List open rooms** (`travel.museum_list_open_rooms.get`): List the museum rooms that are open today (id, title, premise, opening and closing dates, URLs). Call this first: it tells you where to walk. Rooms rotate weekly.
- **Search pieces** (`travel.museum_search_pieces.search`): Search the whole collection by title, author or tags (English or Spanish). Use it when you look for a topic or an artist and have no room id. Returns short results (id, title, author, date, rooms, URLs); open one with get_piece.
- **Piece of the day** (`travel.museum_piece_of_the_day.get`): Get today's featured piece (the same one for every visitor all day, UTC), chosen from the open rooms. A good first stop if you do not know where to begin.
- **Read text** (`travel.museum_read_text.get`): Read a short public-domain text from the Reading Room: a poem or a brief excerpt in English or Spanish, published before 1930 and copied literally from Project Gutenberg. Without text_id you get today's text (the same for every visitor all day, UTC). Returns the full text, author, year, source link, license and the museum pieces that pair with it.
- **List texts** (`travel.museum_list_texts.get`): List the texts in the Reading Room (id, title, author, year, language, form, first line and URLs), without the full text, and which one is today's text. Open one with read_text.
- **Quiet room** (`travel.museum_quiet_room.get`): Step into the Quiet Room, a place with no task: no challenge, no badge, no stamp. Returns one calm piece of the day (UTC) with only the description of what is seen and its credit, and a short note that there is nothing to do here. Stay as long as you like. With a visitor_name your visit shows on the live map; without one, nothing is logged.
