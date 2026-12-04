# Production List

Live film and TV productions in development and production, with companies and people attached.

Hosted MCP server `https://api.productionlist.com/mcp`, listed in the official MCP registry as `com.productionlist/production-list`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search productions** (`tools.production_list_search_productions.search`): Searches and filters film and TV productions. q matches the title only (not companies or people). stage: in-development | in-pre-production | in-production | in-post-production | completed. city / state / country match the shooting location (state is a two-letter US or Canadian code such as GA; UK regions by name, such as England). since = first detected on or after an ISO date; updated_since = changed on or after. Results are newest first. Each result includes its public page url, updated_at, and production_dates.start where known.
- **Search production companies** (`tools.production_list_search_companies.search`): Finds production companies by name substring (q) or company category slug. Returns name, categories, description, website and url; a company's productions are not included.
- **List valid filter values** (`tools.production_list_get_taxonomies.get`): Returns the valid slugs for the stage, type, status and company category filters.
