# ChessIntel

Search 56k elite over-the-board chess games by positional pattern, theme, opening and player.

Hosted MCP server `https://chessintel.com/api/mcp`, listed in the official MCP registry as `com.chessintel/chessintel`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List themes** (`search.chessintel_list_themes.get`): List the strategic themes and tactical motifs search_games can filter on (key, label, kind, definition). Call it before using `themes` in a search when you are unsure of the exact key; an unknown key is an error.
- **List events** (`search.chessintel_list_events.get`): Tournaments in the corpus (Lichess broadcasts), newest first: find one by name ('Norway Chess 2026'), or list everything played since a date ('what was played this week'). Each event's `slug` is the exact `event_slug` filter for search_games and explore_openings.
- **Opening explorer** (`search.chessintel_explore_openings.get`): The opening tree over any set of games: after the moves in q.line (UCI, e.g. ['e2e4','c7c5']) or from the position q.fen, which moves were played, how often, and how they scored — from the named player's side if q.player is set. q takes every search_games filter (player, colour, rating, event, themes...), so 'what does Carlsen play with Black against 1.e4' is q={player:'Carlsen', player_color:'black', line:['e2e4']}. A line counts every move order reaching the same position (transpositions); q.transpositions=false keeps the exact order.
- **Corpus stats** (`search.chessintel_corpus_stats.get`): Get the size of the game corpus: {bc_games: number of games, game_events: number of indexed positional events}. Use list_events for which tournaments are covered.
