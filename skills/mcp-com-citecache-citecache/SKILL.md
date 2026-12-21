# Citecache

Sourced, graded and dated evidence briefs: a knowledge cache to ground agents before web search.

Hosted MCP server `https://citecache.com/mcp`, listed in the official MCP registry as `com.citecache/citecache`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cached evidence briefs** (`search.citecache_search_evidence.search`): Find cached, sourced evidence briefs on a topic before doing your own web search. Returns graded and dated evidence with peer review, theory, POC status, consensus and dissent: for each candidate a one-line answer, consensus standing (consensus/emerging/contested/refuted/unclear), confidence, freshness (as_of, age_days, stale) and the top claims with evidence_kind, peer_review level and POC status. No full body: call get_evidence with an id for that. Call it when the user asks for evidence, references, sources, 'is it true that', the state of research, benchmarks, adoption or the current state
- **Browse cached evidence briefs** (`search.citecache_list_evidence.get`): Browse cached evidence briefs when you do not have a precise query or need an overview of what exists. Returns a bounded page of ids, titles, families, consensus standing, confidence, as_of, age_days, stale and sources_count. Filters: family, standing, max_age_days. Paginate with limit and cursor; pass the returned next_cursor back as cursor. No full body: call get_evidence with an id. Do not use this for a specific evidence question: call search_evidence. Read-only; counts toward the hosted daily quota.
