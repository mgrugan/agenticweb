# Vullto

Social game about famous people: game prices in virtual Coins, top movers and news.

Hosted MCP server `https://mcp.vullto.app/mcp`, listed in the official MCP registry as `app.vullto/vullto`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search people on Vullto** (`media.vullto_search_profiles.search`): Find a public figure in the Vullto game catalog by name or @handle. Returns each match with its username.
- **Who rose and who fell** (`media.vullto_get_top_movers.get`): The people whose Vullto game price rose and fell the most in the last 10 hours.
- **News topics on Vullto** (`media.vullto_list_news_topics.get`): The public news topics Vullto follows, with how many stories each had in the last 7 days: BBB (Big Brother Brasil), F1, GTA 6, Brasileirão and the big football clubs, big tech, music, TV, politics and more.
- **Open challenges (palpites)** (`media.vullto_list_open_challenges.get`): Questions about real events that Vullto players are guessing right now, with the options and when each one closes.
