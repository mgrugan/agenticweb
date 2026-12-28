# RunsBy.ai - AI Business Revenue & Autonomy Levels

Read-only AI business revenue ledger, verified MRR, and A0-A5 autonomy grades (244 tracked).

Hosted MCP server `https://www.runsby.ai/mcp`, listed in the official MCP registry as `ai.runsby.www/runsby-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List graded businesses** (`tools.runsby_mcp_list_levels.get`): Businesses graded on the RunsBy Autonomy Levels (A0 Human-run to A5 Self-running), with level, evidence grade and whether the grade is current. Optional filters: level, current_only.
- **Counts per level today** (`tools.runsby_mcp_level_counts.get`): How many current grades sit at each level today, how many grades are expired, and how many listings are not graded yet.
- **Search AI businesses** (`tools.runsby_mcp_search_ai_businesses.search`): Search and filter all tracked AI businesses on RunsBy.ai by keyword query, category, autonomy level, MRR range (USD), AI model/provider, pricing model, OpenClaw ecosystem flag, solo founder flag, or verified status. Returns dated, status-flagged records.
- **Get AI business revenue benchmarks** (`tools.runsby_mcp_get_revenue_benchmarks.get`): Live aggregate revenue and autonomy benchmarks from RunsBy.ai: summary totals, breakdowns by category, autonomy level (A0 to A5), pricing model, AI model provider, solo vs team, and OpenClaw.
