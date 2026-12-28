# com.eventsynoptic.go/event-synoptic

Live LA events, ticket price comparison, bars & nightlife with real-time happy hours

Hosted MCP server `https://go.eventsynoptic.com/mcp`, listed in the official MCP registry as `com.eventsynoptic.go/event-synoptic`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search events** (`shopping.event_synoptic_search_events.search`): Search upcoming Los Angeles events: concerts, parties, comedy, theater, sport, family, film, festivals, flea/night markets. Brief cards, biggest first: start is LA local time (bare date = time not announced); price_from_usd absent = unknown, 0 = free; rating 1-13 (10+ = major show); medium/low confidence carries a `note` to pass on. Give users the `tickets` link unchanged. get_event has the full record.
- **Find bars and clubs** (`shopping.event_synoptic_find_bars.search`): Los Angeles bars, clubs and hookah lounges by vibe, location or happy hour on now. `id` returns one full record.
- **Find museums** (`shopping.event_synoptic_find_museums.search`): Los Angeles museums and galleries: when each is free (free_today, next_free; free_for = some visitors only, not a free day), what is on view (closing soonest first), hours, admission. `id` returns one full record with every exhibition and the free-day rules.
- **Tonight in LA** (`shopping.event_synoptic_whats_on_tonight.get`): Tonight in LA in one call: top events until ~6 AM plus bars with happy hour on now.
- **Places for kids** (`shopping.event_synoptic_find_kid_places.search`): Places to take children: zoos, theme parks, kids museums, play spaces, bowling. Standing places, not dated events (those: search_events tag #family). `id` returns one full record.
- **Tags and filters** (`shopping.event_synoptic_get_taxonomy.get`): Event tags, bar/club vibes and museum types accepted by the other tools.
