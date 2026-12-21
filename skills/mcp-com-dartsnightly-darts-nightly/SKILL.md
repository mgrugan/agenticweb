# Darts Nightly

PDC darts players, rankings, live and upcoming matches, tournaments, stat leaders, H2H, news and TV.

Hosted MCP server `https://dartsnightly.com/mcp`, listed in the official MCP registry as `com.dartsnightly/darts-nightly`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find PDC players** (`media.darts_nightly_search_players.search`): Find darts players by name, part of a name or nickname (e.g. 'littler', 'The Power'). Returns name, nickname, country, Order of Merit rank, Tour Card and the player's page. Use the slug with get_player.
- **PDC ranking tables** (`media.darts_nightly_get_rankings.get`): The latest PDC ranking table: the Order of Merit (world rankings, prize money over two years), the ProTour Order of Merit, the European Tour and Players Championship tables, or the Premier League table. Optionally filter by country code (ENG, NL, GB-WLS...).
- **Live darts, fixtures and results** (`media.darts_nightly_get_live_and_upcoming.get`): PDC matches right now and around now: 'live' (in progress, with the score), 'upcoming' (today and the next three weeks, UK times, with our win probabilities), or 'results' (the last three weeks, with averages, upsets, 170s and nine-darters). Filter by date, player or televised events.
- **Darts Nightly Desk articles** (`media.darts_nightly_get_desk_articles.get`): The Desk, Darts Nightly's data-led articles: the latest pieces (title, summary, date, link), optionally filtered by a word or player name; or one piece in full by its slug.
