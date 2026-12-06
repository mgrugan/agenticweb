# Footy Ferret

Football lineups, team ratings, tables and results, including lower leagues, women’s and youth.

Hosted MCP server `https://footyferret.com/mcp`, listed in the official MCP registry as `com.footyferret/footy-ferret`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a competition, team or player** (`tools.footy_ferret_search.search`): Competitions, teams and players whose names hold every word of the query, each word matched at the start of a word of the name ("crystal pal"): each with its slug for the other tools, and what tells two of the same name apart.
- **Competitions covered** (`tools.footy_ferret_list_competitions.get`): Football competitions Footy Ferret covers, filtered by country, gender, level or part of the name: each with its slug, country, level, current season, league strength and how many matches and lineups are held.
- **Matches on a day** (`tools.footy_ferret_get_matches.get`): Matches on one UTC day, strongest competitions first: kickoff, state, final score, both teams’ ratings and how many lineups are in, with the day’s totals. Filter by competition or country.
- **Power rankings** (`tools.footy_ferret_get_rankings.get`): Team power rankings on one rating scale, best first: rating, attack, defence, the league each team plays in, and movement over 7 days, with the biggest risers and fallers.
- **League strength** (`tools.footy_ferret_get_league_strength.get`): Competitions ranked by league strength on one rating scale, strongest first: what an average team in each is worth, its rank, country, level and how many rated teams mainly play in it. Filter by country.
