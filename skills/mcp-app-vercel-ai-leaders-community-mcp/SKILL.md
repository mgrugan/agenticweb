# AI Leaders Community

Israeli AI transformation community: next meetup, events, recorded talks, call for speakers.

Hosted MCP server `https://ai-leaders-community.vercel.app/api/mcp`, listed in the official MCP registry as `app.vercel.ai-leaders-community/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the next meetup** (`tools.mcp_get_next_meetup.get`): Get the next upcoming AI Transformation Guild + AI Leaders meetup in Israel: date, time, venue, host, agenda with speakers and abstracts, and the Luma registration link. Returns {meetup: null} when none is scheduled yet.
- **List meetups** (`tools.mcp_list_events.get`): List the community's meetups, newest first, filtered by when (upcoming|past), kind (own|cohost|family) or free text over titles, hosts, talks and speakers. Cursor-paginated; use get_event for one meetup's full details.
- **Search recorded talks** (`tools.mcp_search_talks.search`): Search the recorded talks (YouTube) by title, speaker or topic, e.g. 'MCP', 'measurement', 'SDLC'. Returns title, speaker, topic, the meetup it came from and the video URL.
- **List partner communities** (`tools.mcp_list_communities.get`): List the partner ('family') AI communities in Israel the guild works with, such as MCP Israel and n8n Israel, with links and descriptions.
