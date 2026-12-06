# Agent Ready by WorkPods.ai

Free, open-source checker for how well AI search and AI agents can read and use a website.

Hosted MCP server `https://mcp.workpods.ai/mcp`, listed in the official MCP registry as `ai.workpods/agent-ready-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Draft robots.txt rules for AI crawlers** (`search.agent_ready_mcp_draft_robots_txt_for_ai_craw.get`): Drafts robots.txt groups for the AI crawlers Agent Ready tracks, and a Content-Signal line, from what the site owner wants: crawlers that index for AI search, crawlers that fetch a page because a user asked, and crawlers that collect training data, each allowed or blocked, with per-crawler overrides. It fetches nothing. Use it after check_robots_sitemap_llms_txt or check_ai_crawler_access shows crawlers blocked or allowed against the owner's wishes. result has robotsTxt (the lines to merge), contentSignal, decisions (each crawler with its role and choice) and unknownOverrides (tokens not recog
