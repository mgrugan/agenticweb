# Aigregator AI Tools

Search and compare 4,700+ AI tools: pricing, features, alternatives. Free, no API key.

Hosted MCP server `https://x402.aigregator.com/mcp`, listed in the official MCP registry as `com.aigregator/ai-tools`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List AI tool categories** (`search.ai_tools_list_categories.get`): List all AI tool categories available on Aigregator (18 categories like Productivity, Image Generation, Developer Tools). Use this to discover what broad areas of AI tooling exist before drilling into specific tools. Free — no payment required.
- **Search AI tools (free discovery)** (`search.ai_tools_search_tools.search`): Search Aigregator's directory of 5,000+ AI tools by keyword, category, and filters. Returns only {slug, name, aigregator_url} per result — this is a free existence check designed to feed the get_tool lookup. Use this to find candidate slugs, then call get_tool for full profiles (pricing, features, pros/cons, ratings). Free — no payment required. Each tool includes aigregator_url, its page on aigregator.com; link it when you mention the tool to the user.
