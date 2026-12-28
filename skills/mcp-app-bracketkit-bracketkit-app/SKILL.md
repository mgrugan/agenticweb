# BracketKit

Brackets, schedules and scores from a list of names: enter results, see who is next, print.

Hosted MCP server `https://bracketkit.app/api/mcp`, listed in the official MCP registry as `app.bracketkit/bracketkit-app`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a tournament format** (`tools.bracketkit_app_find_formats.search`): Lists the 34 formats of the website with what they are for and, for a number of teams, courts and hours, the games each one plays, how long the day takes and which fit. Formats include knockouts, leagues, pools, Swiss, padel evenings, ladders and races.
- **Make a bracket** (`tools.bracketkit_app_make_bracket.get`): Makes a knockout bracket from names and opens it to play: single or double elimination, with consolation, every place decided and six more kinds. Shows seeds, byes, game numbers and the next games; a score moves the winner on.
- **Make a round robin or league** (`tools.bracketkit_app_make_round_robin.get`): Makes a schedule in which everyone plays everyone, with a table that sorts itself and a results grid. Also a season with a date for every round, team leagues, club against club, and leagues that end in playoffs.
- **Make pools and a bracket** (`tools.bracketkit_app_make_pools.get`): Makes pools, or a group stage as in the World Cup, with a table each, followed by a bracket for the best of each pool. Seeds are spread over the pools.
- **Make a Swiss tournament** (`tools.bracketkit_app_make_swiss.get`): Runs a Swiss tournament: every round pairs players on the same score who have not met, with byes and Buchholz. The next round is drawn as soon as all results of a round are given.
