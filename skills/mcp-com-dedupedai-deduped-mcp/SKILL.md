# Deduped AI use cases

Weekly hot AI GitHub repos with step-by-step use cases and agent prompts, plus AI news. No key.

Hosted MCP server `https://dedupedai.com/mcp`, listed in the official MCP registry as `com.dedupedai/deduped-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_use_cases** (`media.deduped_mcp_search_use_cases.search`): Search Deduped's catalog of practical AI use cases generated from hot GitHub AI repos. Returns ids, titles, summaries and page urls. Then call get_use_case for steps and an agent prompt.
- **hot_repos** (`media.deduped_mcp_hot_repos.get`): The hottest AI repos on GitHub right now (last 90 days, best first), with a plain-English line each.
- **today_news** (`media.deduped_mcp_today_news.get`): Today's deduped AI news brief: the top stories, each once, with category and a short summary.
