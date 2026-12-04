# AgentGid

Catalog for building with AI agents: tools, APIs, licensed assets, prices and history, recipes.

Hosted MCP server `https://agentgid.com/mcp`, listed in the official MCP registry as `com.agentgid/agentgid`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **API categories** (`shopping.agentgid_list_api_categories.get`): List the categories of APIs for agents AgentGid compares (web search, scraping, sandboxes, memory, vector DBs, LLM gateways, email, voice, payments, blockchain RPC, DEX swap, crypto data, 3D, image, audio, video generation).
- **Compare APIs in a category** (`shopping.agentgid_find_apis.search`): Compare APIs in one category on official price, free tier, MCP support, SDK downloads and status. Filters are optional.
- **Model prices** (`shopping.agentgid_model_prices.get`): API prices of LLMs (per 1M input/output tokens, context) and which agents can use them. Optional filter by name.
- **What developers actually use** (`shopping.agentgid_real_world_usage.get`): From public GitHub repos set up for AI coding agents: the MCP servers developers connect (overall or per agent), common combinations, and per domain (Solana bots, EVM apps, games, agent products, mobile) the APIs, SDKs and packages they use.
- **Current deals and credits** (`shopping.agentgid_current_deals.get`): Active official offers from the makers of AI agents and tools: discounts, free access, extra usage, credits, student, startup and open-source programs. Each comes from the vendor's own page, with its end date and source.
- **Usage-limit resets** (`shopping.agentgid_limit_resets.get`): When Anthropic and OpenAI last reset the 5-hour and weekly usage limits of Claude Code and Codex, how often they do it, and recent resets with a link to each announcement.
