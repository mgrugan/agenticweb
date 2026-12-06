# MakerParade

Search 40,000+ independent apps, games, tools, MCP servers and AI models. Submit launches.

Hosted MCP server `https://makerparade.com/mcp`, listed in the official MCP registry as `com.makerparade/directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`search.directory_search_products.search`): Search the MakerParade catalog of independent apps, games, tools, MCP servers and AI (models, agents, skills, plugins). Reads only. Returns 20 products a page with name, slug, tagline, platforms and link.
- **List AI models** (`search.directory_list_models.get`): AI models with their facts: context size, price per million tokens (through OpenRouter, in US dollars), what each takes and gives, open weights. Read daily from OpenRouter and Hugging Face. Reads only. Returns 50 models a page.
- **The people's AI ranking** (`search.directory_ai_ranking.get`): Which AI people use, and what for: a ranking counted from picks (one pick per person and use; nothing can be bought). Returns the overall ranking and the ranking per use (coding, writing, research, images, …). Reads only.
- **Launch queue status** (`search.directory_queue_status.get`): Live numbers of the launch queue: next free day, earliest paid day, seats left, prices. Reads only; takes no arguments.
