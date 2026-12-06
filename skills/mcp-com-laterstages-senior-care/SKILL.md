# Later Stages

California senior living and care providers from state licensing and Medicare records.

Hosted MCP server `https://mcp.laterstages.com/mcp`, listed in the official MCP registry as `com.laterstages/senior-care`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cities and providers** (`tools.senior_care_search_senior_care.search`): Search California cities and licensed senior living and care providers by name. Use when the user names a provider or a California place. Returns matching cities with provider counts and matching providers with their Later Stages URLs. Covers California only. Read-only public records; no prices, availability or reviews.
- **List cities** (`tools.senior_care_list_cities.get`): List California cities with providers, optionally within one county or having at least one provider of a category, largest first. Use to compare places or find cities near one another. Covers California only. Read-only public records; no prices, availability or reviews.
- **Explain a kind of care** (`tools.senior_care_explain_category.get`): Explain a kind of senior living or care in plain English: who it fits, how California regulates it, how it is paid for, and what to check before choosing. General information, not medical, legal or financial advice.
