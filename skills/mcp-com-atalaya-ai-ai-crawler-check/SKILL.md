# Atalaya AI visibility checks

Does AI recommend a local business, and can AI crawlers read a site? Free checks, no key.

Hosted MCP server `https://atalaya-ai.com/mcp`, listed in the official MCP registry as `com.atalaya-ai/ai-crawler-check`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List known AI crawlers** (`places.ai_crawler_check_list_ai_crawlers.get`): Lists the AI crawler user-agent tokens Atalaya checks, by vendor and purpose (training, search index, user-triggered fetch), so you can write a robots.txt that keeps AI search while opting out of training.
