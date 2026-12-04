# China Marketing AI Intelligence MCP

Remote MCP server for China brand visibility, destination demand, and KOL discovery workflows.

Hosted MCP server `https://api.chinamarketing.ai/mcp`, listed in the official MCP registry as `ai.chinamarketing/intelligence`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_available_flight_months** (`tools.intelligence_list_available_flight_months.get`): List flight months, newest first. Supply both a departure city and a destination to list months with scheduled flights on that route. Omit both for dataset coverage.
- **list_available_spending_countries** (`tools.intelligence_list_available_spending_coun.get`): List countries with spending data for the requested month, in alphabetical order. Omit month for the latest month in the dataset.
- **list_available_spending_months** (`tools.intelligence_list_available_spending_mont.get`): List spending months, newest first. Supply a country from list_available_spending_countries to get its coverage. Omit country for dataset coverage.
- **list_published_briefs** (`tools.intelligence_list_published_briefs.get`): Browse published China Marketing Brief issues, newest first. Use a returned issue_date with list_brief_headlines.
- **list_signal_categories** (`tools.intelligence_list_signal_categories.get`): Get the published signal week and the categories with brand snapshots. Pass both dates and a category to list_signal_brands, list_creator_rank_types, list_topic_rank_types or list_brand_rank_types.
