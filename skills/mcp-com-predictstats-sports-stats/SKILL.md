# PredictStats

Football, basketball, ice hockey, volleyball and handball stats: matches, teams, leagues, referees.

Hosted MCP server `https://api.predictstats.com/mcp`, listed in the official MCP registry as `com.predictstats/sports-stats`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find matches** (`tools.sports_stats_find_matches.search`): Use this to find matches: a team's (optionally against a named opponent) or, without team, a day's, e.g. today's matches or a league's round. Football by default; for basketball, hockey (ice hockey), volleyball or handball pass sport. With team: the last two played and the next three, or those on date. Without team: up to 15 matches of date (default today), optionally of one league (without date its next seven days), and a source link. Each with start time (UTC), status, score once played and page link; pass matchId and sport to get_match_stats. If the teams found are not the ones meant, say s
- **League averages** (`tools.sports_stats_get_league_averages.get`): Use this to compare leagues on one statistic, highest first. Football (default): corners per match over the last 12 months (the home and away sides' averages, over 8.5, 9.5 and 10.5 corners), or this season's cards (yellow, red, over 3.5, 4.5 and 5.5), goals (over 1.5, 2.5 and 3.5, both teams scoring) or the share of matches both teams scored in; the leading leagues of the user's language by default, one country's or every league. Handball (stat goals) and volleyball (stat sets or points): the top leagues this season, with sport. Historical averages, not predictions. End the answer with the re
