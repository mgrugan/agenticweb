# Arena Rete

Italian football: Serie A, B, C fixtures, results, standings, TV channels, top scorers, club news.

Hosted MCP server `https://arenarete.com/mcp`, listed in the official MCP registry as `com.arenarete/arena-rete`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Football matches on a day** (`media.arena_rete_get_matches.get`): Every match on a date (default today, Italy time) in the competitions Arena Rete covers: kick-off time, live minute or final score, competition, match page. Optional competition filter. Use for 'risultati di oggi', 'partite di stasera', 'Serie A results yesterday', 'what's on today'.
- **Latest club news** (`media.arena_rete_get_club_news.get`): The latest articles from the Arena club sections (Arena Bari, Arena Catania, Arena Napoli, Arena Roma, Arena Juve): headline, date and link. Use for 'ultime notizie Napoli', 'news Bari calcio', 'Roma transfer news'.
- **Search Arena Rete** (`media.arena_rete_search.search`): Find the right arenarete.com pages for a question, in the user's language: teams, competitions and their data pages (table, top scorers, injuries), site sections (live scores, where to watch, predicted lineups, highlights, players, club news). Understands Italian, English, Spanish, German and French words. Returns titles and URLs.
- **Matches being played now** (`media.arena_rete_get_live_matches.get`): Every match in progress right now in the competitions Arena Rete covers, with live score and minute; when nothing is live, the next kick-offs of the day. Examples: 'partite in corso adesso', 'risultati in diretta Serie A', 'what football is live now', 'live scores Serie B'.
- **Recent results** (`media.arena_rete_get_results.get`): Final scores of the last days (default the last 3 days, up to 14) for a competition or a team, newest first. Examples: 'risultati Serie B di ieri', 'come è finita la giornata di Serie C', 'Premier League results this week', 'Juventus results'.
- **Upcoming fixtures** (`media.arena_rete_get_fixtures.get`): The calendar of the next days (default 7, up to 45) for a competition and/or a team: date, kick-off time (Italy), round, match page. Examples: 'calendario Serie A prossima settimana', 'quando gioca il Bari', 'prossime partite del Napoli', 'Champions League fixtures', 'Inter schedule'.
