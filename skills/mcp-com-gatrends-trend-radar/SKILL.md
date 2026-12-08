# GAtrends trend radar

Free trend radar for games and tech: what is spiking now in Steam, news, Reddit, Wikipedia.

Hosted MCP server `https://gatrends.com/mcp`, listed in the official MCP registry as `com.gatrends/trend-radar`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Fresh trend signals** (`media.trend_radar_get_trend_signals.get`): Public GAtrends radar for games and big tech. Returns the latest signals from the last 24 hours: spikes in Steam players, news coverage and Wikipedia views for the tracked topics, new topics found in headlines, trending Google searches, new Steam entries, Hacker News stories and new GitHub repositories, with the headlines and links behind each one. Use it to find what just became popular. Read-only, no account needed.
- **Topic status** (`media.trend_radar_get_topic_status.get`): Current figures for the topics on the public GAtrends radar (Steam players online, news articles in 3 hours, Wikipedia views per day) and whether each is above its usual level. Read-only, no account needed.
