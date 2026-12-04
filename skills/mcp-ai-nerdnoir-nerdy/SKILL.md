# Nerdy by Nerd/Noir

A field manual for product and engineering leaders. Search it, or build its nine frameworks.

Hosted MCP server `https://nerdnoir.ai/api/mcp`, listed in the official MCP registry as `ai.nerdnoir/nerdy`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the collection** (`shopping.nerdy_search_collection.search`): Semantic search across the collection, the same engine as the chat on nerdnoir.ai. Returns the closest notes with slug, title, a short excerpt, and the page URL, best first. Optional filters narrow by frontmatter. For a signed-in reader with workshop access, results can include slides from those workshop decks (kind "slide"). Read a note in full with get_note. For Nerd/Noir's judgment on the reader's own situation, use lil_nerdy_ask_question instead.
