# Agents in the Wild

Search real, sourced AI agent deployments with evidence labels and caveats.

Hosted MCP server `https://agentsinthewild.co/mcp`, listed in the official MCP registry as `co.agentsinthewild/agents-in-the-wild`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI agent deployments** (`search.agents_in_the_wild_search_use_cases.search`): Search real, sourced AI agent deployments at named organizations. Each result has the reported outcome and an evidence label saying who made the claim. Call get_use_case for sources and caveats before quoting a result.
- **State of AI agents in production** (`search.agents_in_the_wild_get_dataset_stats.get`): Statistics over all entries: evidence mix, share self-reported, categories, industries, top tools, and years.
