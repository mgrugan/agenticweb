# Panenka: Fantasy Premier League (soccer)

Fantasy Premier League (soccer) stats, projections, matchups, odds, xG, trades and lineups.

Hosted MCP server `https://panenkafantasy.com/mcp`, listed in the official MCP registry as `com.panenkafantasy/panenka`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Premier League players** (`tools.panenka_search_players.search`): Find current English Premier League (soccer) players by name or club short name (e.g. ARS). Returns each one's club, position, availability, fantasy points this season with rank, rest-of-season projection, the id the other tools accept, and a link to his page.
- **Rank Premier League players** (`tools.panenka_rank_players.get`): Rank English Premier League (soccer) players for fantasy: by points this season (official FPL points by default), rest-of-season projection, projected points over the next few gameweeks (waiver and streaming picks), or trade value in the user's league (draft and trade rankings). Filter by position, club or availability. With an FPL Draft league id, lists that league's free agents.
- **Read an FPL Draft league** (`tools.panenka_get_fpl_draft_league.get`): Read an official FPL Draft league (draft.premierleague.com) by its id: its teams and every roster as Premier League (soccer) players, with points this season and rest-of-season projections, plus the best free agents. Passing the same id as league.fpl_draft_league_id to the other tools uses these real rosters.
- **Fixture difficulty and swings** (`tools.panenka_fixture_difficulty.get`): How kind each Premier League (soccer) club's upcoming fixtures are for a position, under the league's scoring: each opponent rated by the fantasy points it has allowed per 90 minutes to that position this season. Views: clubs with the easiest or hardest runs, the biggest swings from recent opponents to upcoming ones, established players whose runs turn kinder, and top players facing hard runs.
- **Next gameweek's odds** (`tools.panenka_gameweek_odds.get`): The next Premier League (soccer) gameweek's chances from Panenka's projections: each club's clean-sheet chance and projected goals, and the players likeliest to score at least once (with their projected goals). The same under every scoring system.
