# Lunoo Rankings

Consensus rankings for 75,000+ products across 2,600+ niches.

Hosted MCP server `https://lunoo.com/mcp`, listed in the official MCP registry as `com.lunoo/rankings`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Resolve a Lunoo niche** (`tools.rankings_find_niche.search`): Resolve a natural-language ranking request to one or more verified Lunoo niche slugs. Pass the user's request instead of guessing a slug. It handles common aliases, typos, and use-case terms, and returns item counts, match explanations, confidence, and tracked Lunoo URLs. Unsupported or unclear requests return an error instead of an unrelated fallback. Choose the closest returned slug, then call get_rankings with that exact slug. Never invent a niche slug or ranking.
