# DeuceWire tennis data

ATP and WTA tennis: today's matches, Pinnacle and Betfair prices, ELO, players, H2H, Slam entry.

Hosted MCP server `https://deucewire.com/mcp`, listed in the official MCP registry as `com.deucewire/tennis`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Tennis today** (`data.tennis_tennis_today.get`): What matters in professional tennis today, from DeuceWire's database: the day's headline, the model's lead bet with its reasoning, ranking points at stake in today's finals and where each finalist would stand, players near a Grand Slam entry line who play today, national-team ties, events in play, titles decided, and the matches being played right now (in_play, with their prediction_id for live_match and live_win_probability). Start here for any question about today.
- **Model picks for a day** (`data.tennis_model_picks.get`): The bets DeuceWire's model has staked for one day under its current rules: player or handicap backed, odds taken, stake in units, venue, the published reasoning, and the result once played. Losses are included. Model output, not betting advice.
- **Model betting record** (`data.tennis_model_record.get`): The model's graded record under its current rules: bets, wins, profit in units, return on stakes and fair closing-line value, with the date the rules started. Optionally one tour.
- **Match estimates and prices** (`data.tennis_match_estimates.get`): A day's matches with the moneyline at Pinnacle and the Betfair exchange, the best price per side, and the model's estimate: the one its bot works from, built only from the components (Elo, ML, serve-return simulation) that pass its health checks. components says which were dropped and why; a dropped component is not evidence of value. These are estimates, not bets; the bets are in model_picks.
- **Find a player** (`data.tennis_player_search.search`): Find players by part of their name. Returns ids to use with player_profile and head_to_head.
- **Elo ranking** (`data.tennis_elo_ranking.get`): DeuceWire's own Elo rating table for a tour, overall or by surface. This is a model rating, not the official ATP or WTA ranking.
