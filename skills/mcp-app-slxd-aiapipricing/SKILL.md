# SLXD AI API Pricing

Look up, compare and track AI model API prices from an AI assistant. No sign-in needed.

Hosted MCP server `https://aiapipricing.slxd.app/mcp/aiapipricing`, listed in the official MCP registry as `app.slxd/aiapipricing`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search models** (`developer.aiapipricing_search_models.search`): Searches the catalogue of AI models and returns their current prices, with a confidence level and the sources backing each price.
- **Recent price changes** (`developer.aiapipricing_recent_changes.get`): Lists recent price increases, decreases, additions and removals across the catalogue, newest first.
- **List providers** (`developer.aiapipricing_list_providers.get`): Lists every provider in the catalogue and how many models each has. These are the houses that MAKE the models: a reseller (Vertex, Bedrock, Azure, OpenRouter, a subscription plan) is a sales channel, not a provider — ask `get_model_price` with a `channel` for what one of those charges.
- **Data sources and their health** (`developer.aiapipricing_data_sources.get`): Explains where the prices come from: which sources are consulted, their weight and licence, when each last succeeded, and whether any is currently failing. Use this to judge how much to trust a price.
- **Find tools** (`developer.aiapipricing_find_tools.search`): Searches the full catalogue of available tools by keyword and returns the matching tool names with a short description. Use it when no directly-listed tool fits the task — many tools are available but not listed. Then call tool_schema for the one you picked, and run_tool to execute it.
