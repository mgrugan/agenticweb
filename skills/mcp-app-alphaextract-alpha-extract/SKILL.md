# Alpha Extract

Read and search ranked daily picks on AI, startups, dev, science and design. Watch competitors.

Hosted MCP server `https://alphaextract.app/mcp`, listed in the official MCP registry as `app.alphaextract/alpha-extract`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List public editions** (`search.alpha_extract_list_feeds.get`): List the six public Alpha Extract editions with their topic, the date of the latest one and its page address.
- **Get a daily edition** (`search.alpha_extract_get_edition.get`): Get the ranked picks of one public edition: rank, title, original link, source and why it matters, plus how many posts were read and the permanent page. Returns the latest completed day unless a date is given.
- **Search past picks** (`search.alpha_extract_search_picks.search`): Search picks from recent public editions, newest first. Matching is literal: every word must appear in the title, source name or reason, so use one or two distinctive words rather than a question.
