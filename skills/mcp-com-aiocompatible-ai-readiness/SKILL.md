# AICompatible AI-readiness checker

Free checker: is a site ready for AI search? Score, AI-bot robots.txt access, issues with fixes.

Hosted MCP server `https://www.aiocompatible.com/mcp`, listed in the official MCP registry as `com.aiocompatible/ai-readiness`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Generate robots.txt rules for AI crawlers** (`search.ai_readiness_generate_robots_txt.get`): Generate ready-to-merge robots.txt rules to allow or block AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot and more). Presets: training-only (block training crawlers, keep AI search and user-initiated fetchers), block-all, allow-all. Note: robots.txt is a request, not access control.
