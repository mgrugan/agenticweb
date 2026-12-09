# STACKS

Research cards: each claim with its source, a verbatim quote and a valid-until date. Read-only.

Hosted MCP server `https://stacks.jakubdudek.com/mcp`, listed in the official MCP registry as `com.jakubdudek.stacks/stacks`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search claims and cards** (`tools.stacks_search.search`): Find claims and cards by words; start here when you have a question. Returns the best hits first: claims in full (the sentence, the verbatim quote, the source link, the dates, the status today) and matching cards (title and description). Not a list of everything: list_cards is the catalogue. "card" keeps the search inside one card.
- **List the cards** (`tools.stacks_list_cards.get`): The catalogue: one line per public card with its topic, title (the question it answers), domain, the date of its last check and how many of its claims are valid, unchecked or in History today. Not a search: to find what the cards say about something use search. detail "full" adds each card's description, other names and url.
