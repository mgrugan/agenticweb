# Devlytica — Indie Hacker AI & SaaS Directory, Launch DB & LLM Pricing

12 read-only tools for indie SaaS launches, 50 directories, 24 LLM prices & 22 AI crawlers.

Hosted MCP server `https://www.devlytica.com/mcp`, listed in the official MCP registry as `com.devlytica/devlytica`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Featured Launches** (`search.devlytica_list_featured_launches.get`): Active 30-day Featured AI & SaaS launches with canonical URLs, stack tags, and .md mirrors.
- **Search SaaS Directory** (`search.devlytica_search_saas_directory.search`): Search verified indie AI/SaaS listings by keyword, category slug, or stack tag.
- **List Categories** (`search.devlytica_list_categories.get`): All 10 AI & SaaS categories with listing counts, applicationCategory, and blueprint URLs.
- **Get Directory Stats** (`search.devlytica_get_directory_stats.get`): Directory totals, top stack tags, launch cohorts, pricing tiers, and snapshot timestamp.
- **List Launch Directories** (`search.devlytica_list_launch_directories.get`): Query the 50-venue SaaS/AI launch directory DB by link attr, pricing, focus, or JSON-LD.
- **Get LLM Model Pricing** (`search.devlytica_get_llm_model_pricing.get`): Dec 2026 LLM API pricing per 1M input, cached, and output tokens across 7 providers.
