# Agent Infra Index

Directory and weekly benchmarks for AI agent infrastructure: sandboxes, browsers, memory, MCP.

Hosted MCP server `https://agentinfraindex.com/mcp`, listed in the official MCP registry as `com.agentinfraindex/agent-infra-index`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find solutions** (`search.agent_infra_index_find_solutions.search`): Match a task to saved infrastructure evidence. Returns interpreted requirements, relevant task guides, source dates, matching options and unresolved requirements. Inspect unresolved requirements before choosing.
- **List categories** (`search.agent_infra_index_list_categories.get`): List published category IDs with source links, saved claim/test dates and research limits.
- **Search providers** (`search.agent_infra_index_search_providers.search`): Literal, case-insensitive search of published provider IDs, names and descriptions in alphabetical order. Empty query lists providers. Returns dated summaries with source links and limits; at most 20 per page.
- **Get free-tier offers** (`search.agent_infra_index_get_free_tier.get`): Read the published free-tier offers, including unknown eligibility, card rules, source/check dates and limits. At most 20 offers per page; optionally filter by category.
- **Get benchmark board** (`search.agent_infra_index_get_benchmark_board.get`): Read the latest saved browser or sandbox board exactly as published, with mixed dates, sample counts, source links and original limits. No new measurements or recalculation.
