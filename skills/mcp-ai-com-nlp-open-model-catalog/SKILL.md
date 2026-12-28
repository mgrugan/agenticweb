# NLP.COM.AI Open Model Catalog

Search curated open-weight AI model releases, licenses, architectures, and primary sources.

Hosted MCP server `https://nlp.com.ai/mcp`, listed in the official MCP registry as `ai.com.nlp/open-model-catalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open-weight model releases** (`shopping.open_model_catalog_search_models.search`): Search curated open-weight model release records by model name, developer, license, parameter or context description, and technical features. Returns canonical NLP.COM.AI pages and primary sources.
- **List recent open-weight model releases** (`shopping.open_model_catalog_recent_models.get`): Return the newest curated open-weight model release records, optionally limited to releases on or after an ISO 8601 date.
- **Get a complete open-weight model record** (`shopping.open_model_catalog_get_model.get`): Return the complete curated record for one model or model-family release, addressed by the slug returned from search_models or recent_models.
- **List empirical multi-agent & model research monographs** (`shopping.open_model_catalog_list_research.search`): List NLP.COM.AI empirical research articles (AI Worlds & Agent Factories series on parallel coding swarms, Ultracode workflows, skill distillation, and open-weight model evaluations), optionally filtered by keyword query.
- **Get a complete empirical research monograph (Markdown & telemetry)** (`shopping.open_model_catalog_get_research.search`): Return the complete Markdown text and/or structured JSON experiment telemetry for an NLP.COM.AI research monograph addressed by slug (for example 'neolab', 'threnody', 'claude-of-duty-gauntlet', or 'kaiju-copter').
