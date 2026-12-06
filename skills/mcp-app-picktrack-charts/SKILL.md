# PickTrack — DJ charts

Monthly DJ charts in 16 genres with BPM, Camelot key, track lookup and harmonic mixing matches.

Hosted MCP server `https://picktrack.app/mcp`, listed in the official MCP registry as `app.picktrack/charts`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a genre chart** (`search.charts_get_chart.get`): Current monthly PickTrack chart for one genre: the Top 3 tracks with artist, BPM, Camelot key, release date and SoundCloud link, plus the BPM/key of the next locked ranks and a link to the full chart.
- **Number 1 of every genre** (`search.charts_get_charts_overview.get`): The current #1 track of every PickTrack genre chart (16 genres) with BPM, Camelot key and links.
- **Find a track in the charts** (`search.charts_find_track.search`): Look up a track or artist in this month's PickTrack charts: which genre chart it is in, its rank, BPM and Camelot key.
