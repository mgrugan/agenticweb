# The Aggregate — LLM benchmark aggregate

LLM rankings from public benchmarks, model comparisons and source-linked results. Updated daily.

Hosted MCP server `https://theaggregate.ai/mcp`, listed in the official MCP registry as `ai.theaggregate/the-aggregate`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Aggregate leaderboard** (`tools.the_aggregate_get_leaderboard.get`): Top of the cross-benchmark aggregate ranking: published Aggregate Ratings combine public benchmark evidence on one scale (call about_the_aggregate for the current coverage and method). One row per model by default, fused across reasoning-effort settings. Supports paging via limit/offset.
- **Search models** (`tools.the_aggregate_search_models.search`): Find ranked models by (partial) name or provider. Returns rank, Aggregate Rating and the model page URL. One row per model by default, fused across reasoning-effort settings.
- **Search benchmarks** (`tools.the_aggregate_search_benchmarks.search`): Find benchmarks in the aggregate by (partial) name. Returns model coverage, difficulty on the rating scale, and the benchmark page URL.
- **Prediction duel standings** (`tools.the_aggregate_get_prediction_duel.get`): Guesswork — the public prediction duel: every day frontier LLMs and The Aggregate's own IRT model predict newly scraped benchmark scores before seeing them, and the errors are scored. Returns the current monthly standings, wins and losses included.
- **About The Aggregate** (`tools.the_aggregate_about_the_aggregate.get`): What this data is: the published rating method, current coverage counts, update cadence, and how to cite it.
