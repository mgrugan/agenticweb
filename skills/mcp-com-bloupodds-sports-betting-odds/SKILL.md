# BLOUP: sports betting chances and parlay calculator

How often a parlay lands, who is out, who should score. NBA, NFL, NHL, soccer. Free, no key.

Hosted MCP server `https://bloupodds.com/mcp`, listed in the official MCP registry as `com.bloupodds/sports-betting-odds`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **The next games** (`tools.sports_betting_odds_next_games.get`): Use this to list the games to come with each side’s chance of winning, the earliest first.
- **Who should score, and the players’ figures** (`tools.sports_betting_odds_player_chances.get`): Use this for a list of players: who is likeliest to score a goal or a touchdown, with the fair odds, or the points, rebounds, assists and yards to expect. One market at a time, for the next games.
- **Who is out** (`tools.sports_betting_odds_injury_report.get`): Use this to know who is out, doubtful or questionable in the next NBA, NFL or NHL games, game by game.
- **Last Man Standing and survivor pools: the route** (`tools.sports_betting_odds_last_man_standing.get`): Use this for a Premier League Last Man Standing, Last Person Standing or survivor pool, where a player picks one club to win each gameweek and never the same twice. Gives the club to take each gameweek so that the whole route gets through most often.
