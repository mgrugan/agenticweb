# hearthis.at (public)

Read-only access to hearthis.at: search tracks, DJ mixes, profiles, sets, groups and events.

Hosted MCP server `https://api-v2.hearthis.at/mcp/`, listed in the official MCP registry as `at.hearthis/hearthis-public`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search** (`search.hearthis_public_search.search`): Search hearthis.at for tracks, artists (users) or playlists by text.
- **Feed** (`search.hearthis_public_get_feed.get`): Newest public tracks on hearthis.at, or the popular ones (optionally within one genre).
- **Genres** (`search.hearthis_public_list_genres.get`): All genres of hearthis.at with their ids and slugs.
- **Home section** (`search.hearthis_public_get_home_section.get`): One section of the hearthis.at home screen: stories (banners), latest_artists (featured artists), moods, newcomers (first upload in the last 7 days), genres_today (sounds per genre in the last 24 h), premium (plans and running promotion).
- **Events** (`search.hearthis_public_get_events.get`): Upcoming events (gigs, live shows) on hearthis.at, or one event with its id.
- **Groups** (`search.hearthis_public_list_groups.get`): Public groups of a genre, or the groups a user owns (user_groups).
