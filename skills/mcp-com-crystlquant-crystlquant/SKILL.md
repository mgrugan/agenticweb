# CrystlQuant

Sports win chances before every game, next to the market's, graded after. NFL, NBA, UFC, cycling.

Hosted MCP server `https://crystlquant.com/mcp`, listed in the official MCP registry as `com.crystlquant/crystlquant`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's board** (`tools.crystlquant_todays_board.get`): The games on CrystlQuant's board today and tomorrow, in start order: each matchup, its start time and CrystlQuant's pick, with a link to each game's page. The board carries no chances; each game's CrystlQuant chance, the market's chance and the gap are on the game's page.
- **Biggest gaps vs the market** (`tools.crystlquant_biggest_gaps.get`): The three upcoming games where CrystlQuant and the market disagree most, biggest gap first, including games where they back different winners. Each row links to the game's page; every other disagreement is on crystlquant.com (the link comes with the answer).
- **Title chances** (`tools.crystlquant_who_wins_it_all.get`): Title chances: each league's likeliest champions from CrystlQuant's season forecasts, with the change since the last update and a link to the league's page. A row with no CrystlQuant number yet shows Blindside's chance and says so. The limit is per league.
