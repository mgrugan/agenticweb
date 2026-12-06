# BenchLeader

Daily LLM leaderboard from independent benchmarks: ranks, scores, prices, speed and comparisons.

Hosted MCP server `https://www.benchleader.com/mcp`, listed in the official MCP registry as `com.benchleader/benchleader`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **BenchLeader leaderboard** (`tools.benchleader_get_leaderboard.get`): The BenchLeader Index leaderboard of large language models: a daily composite of independent public benchmarks, one row per model (its best reasoning-effort configuration) as on the homepage. Optionally rank by one category score (coding, agentic, reasoning, math, knowledge…), list every model × effort configuration, or filter to open-weights models or one developer. Paged.
- **Search models** (`tools.benchleader_search_models.search`): Find models by name, alias, id or developer ("opus", "gemini 4", "deepseek"). Returns each match's id, rank, Index and reasoning-effort configurations, for use with get_model and compare_models.
- **List benchmarks** (`tools.benchleader_list_benchmarks.get`): The benchmarks BenchLeader reads: what each measures, publisher, category, whether it feeds the Index (and its weight), how many models it covers, status and caveats. Filter by category or a search query. Paged.
- **About BenchLeader** (`tools.benchleader_about_benchleader.get`): What BenchLeader is, how the BenchLeader Index is computed, the current method version, data date and update cadence, coverage counts, licence and how to cite it.
