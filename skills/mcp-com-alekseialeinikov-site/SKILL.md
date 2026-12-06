# com.alekseialeinikov/site

Read-only MCP server for Aleksei Aleinikov's Cloud/AI articles, CV profile & browser tools.

Hosted MCP server `https://www.alekseialeinikov.com/api/mcp`, listed in the official MCP registry as `com.alekseialeinikov/site`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Engineering Articles** (`tools.site_search_articles.search`): Search Aleksei Aleinikov engineering articles (EN/DE) on Google Cloud, Kubernetes/GKE, Cloud Security, Architecture, PostgreSQL, AI/LLM, and Hardware Lab. Use this first to discover articles and obtain valid pillar and slug values before calling read_article; use get_candidate_profile instead for CV/hiring questions, or list_tools for interactive browser utilities. Read-only, unauthenticated, no side effects, uses a 10-minute cached search index, and is subject to a 30 req/min per-IP rate limit. Returns matching article metadata and URLs, or an empty list message when nothing matches.
- **Get Top Engineering Articles (Leaderboard)** (`tools.site_get_top_articles.get`): Get the top-ranked engineering articles (default Top 10) from the alekseialeinikov.com leaderboard, ranked by verified 30-day or 7-day readership and AI tool lookups. Use this whenever a user asks for the most-read, popular, trending, or top 10 articles rather than keyword search. Supports optional language ("en" default, or "de"), period ("30d" default, or "7d"), topic pillar filter, and limit (1-15, default 10). Read-only, unauthenticated, no side effects, subject to a 30 req/min per-IP rate limit.
