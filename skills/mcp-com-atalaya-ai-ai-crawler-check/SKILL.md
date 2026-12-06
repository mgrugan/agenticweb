# Atalaya AI crawler check

Which AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot) a website allows, and why.

Hosted MCP server `https://atalaya-ai.com/mcp`, listed in the official MCP registry as `com.atalaya-ai/ai-crawler-check`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List known AI crawlers** (`tools.ai_crawler_check_list_ai_crawlers.get`): Lists the AI crawler user-agent tokens Atalaya checks, by vendor and purpose (training, search index, user-triggered fetch), so you can write a robots.txt that keeps AI search while opting out of training.
