# Infrabase

Hand-verified AI infrastructure directory: tools, alternatives, EU providers, LLM API prices.

Hosted MCP server `https://infrabase.ai/mcp`, listed in the official MCP registry as `ai.infrabase/directory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI infrastructure tools** (`search.directory_search_tools.search`): Search Infrabase.ai, a hand-verified directory of AI infrastructure products: inference APIs, GPU clouds, vector databases, agent frameworks, observability, gateways and more. Filter by free text, category, job (what the product does) or European headquarters. Returns each product's name, slug, tagline, jobs, pricing model, HQ country, icon and links, plus the total match count. Each result's slug is accepted by get_tool and find_alternatives. CC-BY-4.0. Each result includes an infrabase_url for attribution.
- **List models with verified prices** (`search.directory_list_models.get`): List every AI model with verified per-provider pricing on Infrabase.ai: its slug, how many providers have a verified price and the cheapest one. The slug is accepted by model_prices, which returns the full price table. Data is hand-verified. CC-BY-4.0. Each result includes an infrabase_url for attribution.
- **Voice API prices** (`search.directory_voice_prices.get`): Verified prices for text-to-speech, speech-to-text and voice agent platforms, as each vendor publishes them. Each row has the price and unit as written, a comparable USD figure in one unit per job (per 1M characters for text-to-speech, per audio hour for speech-to-text) where the conversion is exact, the free tier terms, the source pricing page and the date it was verified. Rows are ordered by comparable price only; rows without a comparable figure come last. CC-BY-4.0. Each result includes an infrabase_url for attribution.
- **List European providers** (`search.directory_list_european_providers.get`): List AI infrastructure providers headquartered in Europe, for data residency and sovereignty questions. Optionally narrow by category or job; results come in pages, with the total and the next offset. Data is hand-verified. CC-BY-4.0. Each result includes an infrabase_url for attribution.
- **Featured listing info** (`search.directory_featured_listing_info.get`): Returns the price of an Infrabase.ai featured listing, the pages it appears on and what it does not change. Read-only.
