# Arena Rete

Italian football: Serie A, B, C fixtures, results, standings, TV channels, top scorers, club news.

Hosted MCP server `https://arenarete.com/mcp`, listed in the official MCP registry as `com.arenarete/arena-rete`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Football matches on a day** (`media.arena_rete_get_matches.get`): Every match on a date (default today, Italy time) in the competitions Arena Rete covers: kick-off time, live minute or final score, competition, match page. Optional competition filter. Use for 'risultati di oggi', 'partite di stasera', 'Serie A results yesterday', 'what's on today'.
- **Latest club news** (`media.arena_rete_get_club_news.get`): The latest articles from the Arena club sections (Arena Bari, Arena Catania, Arena Napoli, Arena Roma, Arena Juve): headline, date and link. Use for 'ultime notizie Napoli', 'news Bari calcio', 'Roma transfer news'.
- **Search Arena Rete** (`media.arena_rete_search.search`): Find the right arenarete.com pages for a question: teams, competitions and site sections (standings, live scores, where to watch, top scorers, predicted lineups, injuries, highlights, club news). Returns titles and URLs.
