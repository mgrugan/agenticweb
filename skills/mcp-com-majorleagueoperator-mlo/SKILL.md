# Major League Operator

Youth baseball rankings, events, Saturday games, and player ratings. Read-only.

Hosted MCP server `https://www.majorleagueoperator.com/api/mcp`, listed in the official MCP registry as `com.majorleagueoperator/mlo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What can MLO do?** (`tools.mlo_mlo_what_can_i_do.get`): Overview of the MLO MCP server: what data is live, how fresh it is, and the full tool list. Call this first.
- **National Top 25 teams** (`tools.mlo_mlo_rankings_top25.get`): National Top 25 teams per age, ranked by power rating across all states. Only 10U and 11U exist, frozen as of Nov 25, 2026 — TBA publishes no power ratings after that date.
- **Youth baseball events** (`tools.mlo_mlo_events.get`): MLO's stored tournament/event list (53 events): organizer, dates, location, ages, registration deadline and status. Upcoming events by default.
- **Saturday game slate** (`tools.mlo_mlo_saturday_games.get`): This weekend's Saturday game slate from the organizers' own listings (277 games on Dec 5, 2026): tournaments, divisions, times, teams and fields. Filter by organizer or age group.
- **Tournament results** (`tools.mlo_mlo_tournament_results.get`): Posted post-game tournament results recorded by MLO's weekend recap (snapshot as of Dec 5, 2026; most recent first). Filter by tournament, division or date. Ties are returned with tie: true and a teams list.
- **Search player profiles** (`tools.mlo_mlo_player_search.search`): Search MLO's stored player profiles by name, nickname, hometown or team. Profiles are fictional sample players in Perfect Game stat format, not real players — say so when you show one.
