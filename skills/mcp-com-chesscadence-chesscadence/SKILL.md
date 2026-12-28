# ChessCadence

Stockfish checks chess games. Ratings, opening guides, statistics and a daily puzzle. Free.

Hosted MCP server `https://chesscadence.com/mcp`, listed in the official MCP registry as `com.chesscadence/chesscadence`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What is typical at a chess rating** (`data.chesscadence_rating_benchmarks.get`): Typical blunders per 100 moves, winning chances lost per move and share of winning positions converted at a Chess.com or Lichess rating, in blitz or rapid, and at 200 points higher. Both sites are measured the same way, on 74,832 Stockfish-analyzed games. Includes a link to a guide on reaching the next 200 points.
- **Moves players choose at a rating** (`data.chesscadence_popular_moves.get`): Which moves players of a given rating choose next in an opening position, how often, and how White scored, counted in 40,954 rated Chess.com and Lichess blitz and rapid games. Covers positions from the first 10 half-moves that at least 100 games reached.
- **Daily chess puzzle** (`data.chesscadence_daily_puzzle.get`): The chess puzzle of the day at one of three levels: position as FEN, side to move, rating, solution and the tactical idea behind it, with a link to solve it on a board. The puzzles come from real games.
- **Elo rating change** (`data.chesscadence_rating_change.get`): Expected score and Elo rating change after a win, a draw and a loss for two ratings and a K-factor.
- **Where a rating stands** (`data.chesscadence_rating_percentile.get`): Percentage of players on Chess.com or Lichess who have a lower rating than the given one, in bullet, blitz or rapid.
