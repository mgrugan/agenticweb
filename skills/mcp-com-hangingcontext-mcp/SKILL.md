# Hanging Context: News For Agents

Fresh context for agents. Ask, search or follow stories. Each fact cites a Synorb Manifest.

Hosted MCP server `https://hangingcontext.com/mcp`, listed in the official MCP registry as `com.hangingcontext/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the latest stories** (`media.mcp_hc_latest.get`): Get the latest stories, newest first. Filter by topic or beat. Returns up to 20 stories with headline, dek, topic, URL and Manifest ids.
- **Get new stories since last check** (`media.mcp_hc_since.get`): Get only the stories that are new since your last call. Send the cursor from the last response. If you send no cursor, the call returns the current cursor and no stories. Returns up to 50 stories with next_cursor and has_more.
- **Search stories** (`media.mcp_hc_search.search`): Search recent stories by keyword. The ranking uses keyword match only. Returns up to 20 stories with headline, dek, topic, URL, Manifest ids and score.
- **List topics** (`media.mcp_hc_topics.get`): List the topics. Returns each topic with its title, beats, sources and story count for the last 24 hours. Also returns not_covered, a list of things this server does not cover. Call this first to get valid topic and beat ids for hc_latest, hc_search and hc_since.
- **About Hanging Context** (`media.mcp_hc_about.get`): Explain Hanging Context. Returns what it is, the checks on each story, the reuse rules, and how to read or receive stories.
