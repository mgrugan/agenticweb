# AIblogly AI Models

AI model facts from aiblogly.com: vendor API prices, context windows, licences, LMArena ranks.

Hosted MCP server `https://www.aiblogly.com/mcp`, listed in the official MCP registry as `com.aiblogly/models`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI models** (`developer.models_search_models.search`): Find published AI models on aiblogly.com by name, vendor or category. Returns price per 1M tokens, context window, release date, licence, status and current LMArena rank, each with the model page URL to cite.
- **Top models by LMArena Elo** (`developer.models_top_models.get`): The highest-rated models in a category by current LMArena Elo (ranks older than 14 days are excluded), with links to the aiblogly rankings.
- **Upcoming AI model shutdowns** (`developer.models_upcoming_shutdowns.get`): AI models with an announced shutdown date, soonest first: the date, days left, the replacement the vendor names with its price and context window, and the vendor notice. Use it to check whether a model an app depends on is ending.
