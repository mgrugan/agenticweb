# b/cited

AEO tools: scan any URL for AI-citation readiness, read the public leaderboard and citation panel.

Hosted MCP server `https://mcp.bcited.ai/public`, listed in the official MCP registry as `ai.bcited/bcited`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List leaderboard categories** (`tools.bcited_list_leaderboard_categories.get`): List the 12 industry categories of b/cited's public AEO readiness leaderboard (slug, name, description).
- **Look up a b/cited glossary term** (`tools.bcited_lookup_glossary.search`): Define a term the way b/cited's glossary defines it — AEO, citation, brand rank, visibility score, authority score, topical cluster, coverage diff, llms.txt, ai.txt, and 30 more. Matches on term, alias, or slug, and returns the best match plus close alternatives. With no term, returns every entry.
