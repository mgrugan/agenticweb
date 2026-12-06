# SuperIndex AI model rankings

AI model rankings from public benchmarks: SI Score, prices, best model per job. Free, no key.

Hosted MCP server `https://superindex.app/mcp`, listed in the official MCP registry as `app.superindex/superindex`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AI model leaderboard** (`tools.superindex_leaderboard.get`): Top models by SI Score, optionally filtered. Returns rank, SI Score, pillar scores, prices, context, release date, open weights and page URL.
- **Best model for a job** (`tools.superindex_best_for_job.get`): Ranking for one job from job-specific public boards: coding, agentic (tool use), research, screens (judging screenshots/UI), video, computer-use. Includes which top models have not been tested yet.
- **Cheapest model at a score** (`tools.superindex_cheapest_at_score.get`): Models with SI Score at or above min_si, cheapest blended price first. Use to pick the best value at a quality bar.
- **New model releases** (`tools.superindex_new_releases.get`): Models released in the last N days, newest first, with SI Score once benchmarked.
