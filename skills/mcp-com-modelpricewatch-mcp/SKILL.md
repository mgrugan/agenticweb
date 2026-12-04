# com.modelpricewatch/mcp

Live LLM API pricing: token prices, comparisons, cheapest-model lookups. No key required.

Hosted MCP server `https://modelpricewatch.com/mcp`, listed in the official MCP registry as `com.modelpricewatch/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search models** (`developer.mcp_search_models.search`): Search the live LLM pricing database by model name, provider, or id. Returns matching models with current input/output prices (USD per 1M tokens), context window, modality, and category. Use this to answer 'how much does <model> cost' or 'what models does <provider> offer'.
- **Find cheapest models** (`developer.mcp_cheapest_models.get`): Find the cheapest current models, ranked by input price, output price, or a blended cost. The generic ranking covers generative text models (embeddings, OCR and realtime models are excluded — they price different work); pass category to rank a specific pool instead, e.g. 'embedding'. Use to answer 'what is the cheapest model for <use case>'.
- **List providers** (`developer.mcp_list_providers.get`): List all tracked AI model providers (OpenAI, Anthropic, Google, etc.) with a short description and their pricing page.
