# Scotland.art

Where to see Scottish contemporary art: Highlights, day plans, 340 venues, public art, artists.

Hosted MCP server `https://scotland-art-mcp.cold-shape-d033.workers.dev/mcp`, listed in the official MCP registry as `art.scotland/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Scotland.art Highlights** (`tools.mcp_get_highlights.get`): Scotland.art's Highlights: the 20 places to see Scottish contemporary art that its curator would send a friend to first. Each has a reason to go, practical notes (free or ticketed, opening patterns) and links. Optionally filter to Glasgow or Edinburgh.
- **Find art venues** (`tools.mcp_find_venues.search`): Search Scotland.art's map of about 340 places to see art across Scotland, plus about 150 works of public art (for those, find_public_art gives artist, year and how to reach them): museums and public galleries, commercial galleries, artist-led spaces, art schools and public collections. Without types or a query it returns the contemporary art picks only. Public collections mainly house 'traditional' art and are not contemporary recommendations; they, art schools, bookshops and project spaces come back when asked for, or when an area has nothing else. Filter by area, type, free text, or distance
- **Find a Scottish artist** (`tools.mcp_find_artist.search`): Look up living Scottish contemporary artists Scotland.art follows: where they are from and based, medium, art school, recognition, and links (website, Instagram, Wikipedia, Art UK). Search by name, or list by where they are based or by medium.
- **Find public art outdoors** (`tools.mcp_find_public_art.search`): Find public art in Scotland: about 150 sculptures, murals and other works outdoors, made since 1980, such as The Kelpies or Antony Gormley's 6 Times. Search by area, by artist, or near a place. Each work comes with its artist, year, photo and how to reach it. Use for 'what sculpture can I see near Inverness', 'outdoor art in Glasgow' or 'public art by Andy Scott'. For galleries and museums use find_venues.
- **What's on now** (`tools.mcp_whats_on.get`): Where to check current exhibitions. Scotland.art does not list shows; this returns the websites and Instagram accounts of Scotland.art's picks in an area (or one named venue), where each venue posts what is on.
