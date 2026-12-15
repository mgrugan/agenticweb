# Footy Ferret

Football lineups, team ratings, tables and results, including lower leagues, women’s and youth.

Hosted MCP server `https://footyferret.com/mcp`, listed in the official MCP registry as `com.footyferret/footy-ferret`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a competition, team or player** (`tools.footy_ferret_search.search`): Competitions, teams and players whose names hold every word of the query, each word matched at the start of a word of the name ("crystal pal"): each with its slug for the other tools, and what tells two of the same name apart. Type names as people say them: "FC", "United" or "City" may be left out of the stored name ("Chelmsford City" finds Chelmsford); "Women", "Ladies" or "W" and "U21" or "Under 19" filter by gender and age group; a country filters teams ("Galatasaray Turkey"). Exact names come first. When nothing holds every word, match is "near" (a typo corrected, or a word or filter left 
- **Competitions covered** (`tools.footy_ferret_list_competitions.get`): Football competitions Footy Ferret covers, filtered by country, gender, level or part of the name: each with its slug, country, level, current season, league strength and how many matches and lineups are held.
- **Matches on a day** (`tools.footy_ferret_get_matches.get`): Matches on one UTC day, under their competitions, strongest first: kickoff, final score, both teams’ ratings before the match and how many lineups are in, with the day’s totals. Filter by competition or country.
- **Power rankings** (`tools.footy_ferret_get_rankings.get`): Team power rankings on one rating scale, best first: rating, attack, defence, the league each team plays in, and movement over 7 days; with movers, the week’s biggest risers and fallers. With country, one country’s clubs (“the best clubs in Norway”), each with its rank in the country and in the world.
- **League strength** (`tools.footy_ferret_get_league_strength.get`): Competitions ranked by league strength on one rating scale, strongest first: what an average team in each is worth, its rank, country, level and how many rated teams mainly play in it. Filter by country.
