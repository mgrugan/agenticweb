# Base of AGI

AI news in TR/EN/ES/RU, a daily stack brief and a verified MCP/plugin/skill catalog. Read-only.

Hosted MCP server `https://baseofagi.com/mcp`, listed in the official MCP registry as `com.baseofagi/news`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest AI news** (`shopping.news_latest_news.get`): Newest AI news stories: headline, short teaser, date, publisher and the original source_url to cite. Useful when the user asks what is new in AI. Optional category filter (e.g. anthropic, models, research, open-source).
- **Search AI news** (`shopping.news_search_news.search`): Search the AI news archive (since January 2026) for a company, model, product or topic. All query words must match; headlines in all four languages, teasers for the last 45 days; newest first among equal matches.
- **Daily stack brief** (`shopping.news_daily_brief.get`): What changed for a developer's stack: security notes, breaking changes, model releases, new tools and news, tagged by stack (rule-based), each with a source. Useful for "what changed in my stack?". Pass stack tags (e.g. claude-code, mcp, supabase, vercel) and optionally a since date. 30-day window.
- **Find MCP servers, plugins and skills** (`shopping.news_find_tools.search`): Search a catalog of MCP servers, Claude Code plugins, skills and hand-picked agent tools, checked on GitHub. Useful when the user needs a tool for a task; commercial_use=yes keeps licenses that allow commercial use (MIT/Apache/BSD-style, also MPL/LGPL; not legal advice). Each result has license, commercial_use (derived from SPDX), install info as the source states it and the repository. Install only with the user's approval.
