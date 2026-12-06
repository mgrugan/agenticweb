# Static Radio

What's on Static Radio's live stations now and next, with show links and listen links. Read-only.

Hosted MCP server `https://staticradio.app/mcp`, listed in the official MCP registry as `app.staticradio/static-radio`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List stations** (`tools.static_radio_list_stations.get`): Lists Static's stations in dial order: id, name, a one-line description, how many people are listening right now (when known) and a link that tunes in live. Start here to find a station's name or id.
- **What's on now** (`tools.static_radio_whats_on.get`): What's playing right now on one station, or on every station if none is given: the show and episode title, how far in it is and how long is left, the episode's web page, the show's support link when there is one, cover art, and the station's listen link (which tunes in live; listeners don't pick an episode). Community bulletins between episodes are reported as community bulletins.
- **Find something on now** (`tools.static_radio_find_on_now.search`): Looks across every station for what's on now and in the next few hours, matching the words of a topic against show names and episode titles (simple word matching). Leave the topic out for a guide to everything on now and coming up soon. Good for 'is anything about birds on?' or 'when's the next PBS News Hour?'.
