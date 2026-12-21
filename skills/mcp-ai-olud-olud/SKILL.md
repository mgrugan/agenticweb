# olud.ai

Search 12,000+ open-source AI projects, model prices and open-source alternatives.

Hosted MCP server `https://olud.ai/mcp.php`, listed in the official MCP registry as `ai.olud/olud`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open-source AI projects** (`search.olud_search_open_source_ai.search`): Search 12,000+ open-source AI projects by name, topic or what they do (e.g. "OCR", "text to speech", "vector database", "local LLM runner"). Returns stars, licence, language, a health score and the project page on olud.ai.
- **List and filter AI models** (`search.olud_list_models.get`): Catalogue of AI models with context window, price per million tokens (input and output), provider, modality and tool-calling support. Filter by provider, by maximum output price, or by minimum context — useful to answer "which model fits this budget and this context length?". In hosts that support MCP Apps this also returns an interactive cost panel: set a monthly budget and a monthly token volume, and see which models actually fit, recomputed as the figures change. Hosts without MCP Apps simply get the text.
- **What is moving right now** (`search.olud_trending_projects.get`): Projects currently accelerating. "trending" = strongest recent star growth; "emerging" = healthy but still little-known, which is where the finds are; "top_health" = best maintained. Updated daily.
