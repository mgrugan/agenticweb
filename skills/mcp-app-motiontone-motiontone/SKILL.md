# Motiontone

Motiontone is a browser-based motion graphics editor that syncs visuals to music.

Hosted MCP server `https://motiontone.app/api/mcp`, listed in the official MCP registry as `app.motiontone/motiontone`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Motiontone templates** (`media.motiontone_search_templates.search`): Use when the user wants an animated tour or show announcement, a gig or club-night flyer, a release announcement or countdown, a festival lineup, a lyric video, a music visualizer or a Spotify Canvas loop. Finds Motiontone templates that move to a song's beat. Returns each match with a preview image, a link that opens it in the browser editor, and its editable text blocks (blockId and current words), which open_template can replace. When nothing matches, returns popular templates with fallback set to true.
