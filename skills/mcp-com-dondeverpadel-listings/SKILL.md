# Dónde Ver Pádel

TV channels, streams and match times for Premier Padel and FIP padel, by country and date.

Hosted MCP server `https://dondeverpadel.com/mcp`, listed in the official MCP registry as `com.dondeverpadel/listings`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Matches on a day** (`tools.listings_matches_on_day.get`): Premier Padel and FIP padel matches on one day, with local start times and the official channels showing them in the viewer's country. Times with time_confirmed false are not confirmed yet. On a day with no matches it gives the next tournament and any tournament under way with no order of play yet. Each answer includes a source link to the matching page on DondeVerPadel.com, where late changes appear.
- **Upcoming tournaments** (`tools.listings_upcoming_tournaments.get`): The next Premier Padel and FIP padel tournaments, including any under way: name, category, dates, city and venue. Each answer includes a source link to the matching page on DondeVerPadel.com, where late changes appear.
- **Channels in a country** (`tools.listings_channels_in_country.get`): Official channels showing Premier Padel and FIP padel in one country: free or paid, and which events. Each answer includes a source link to the matching page on DondeVerPadel.com, where late changes appear.
