# The MCP Census

Vet any MCP server before you depend on it. Stamp: PASS, REVIEW, or BLOCK.

Hosted MCP server `https://api.mcpcensus.com/mcp`, listed in the official MCP registry as `com.mcpcensus/census`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search MCP servers** (`tools.census_census_search.search`): Search MCP servers by keyword or partial name (e.g. 'github', 'postgres'). Returns ranked matches with health/trust. Also returns: resolved_query (auto typo fix), disambiguate (when unsure), known_brand (we recognize a strong product but it has no official MCP — e.g. CodeRabbit), research (watchlist/confirmed_absent), query_intent (brand_lookup|category|package|install_gate|junk — does not change ranking), intent_cta (preflight when they asked an install-gate question). Prefer official_match=true rows. Never invent servers.
- **Census ecosystem stats** (`tools.census_census_stats.get`): Ecosystem headline numbers from the live census (same payload as GET /v1/stats). Unmetered. Returns total servers, healthy/issues counts, popular (gh_stars>=1000), remote-capable count, github-linked count, and captured_at. No invented metrics.
- **Recently discovered MCP servers** (`tools.census_census_recent.get`): Newest MCP servers by real first_seen_at (same payload as GET /v1/recent). Unmetered. Only rows with a known first-seen date — never invents or guesses discovery times. Optional limit 1–50 (default 20).
- **Census coverage report** (`tools.census_census_coverage.get`): Public transparency report (same payload as GET /v1/coverage). Unmetered. Live D1 census/identity/remote/protocol/adoption/pipeline counts plus method notes — never invents completeness percentages or a brand_audit punch list.
- **List MCP Census policies** (`tools.census_census_policy_list.get`): List the exact immutable Preflight v1 built-in policy objects, canonical ruleset, and policy digests. Unmetered.
