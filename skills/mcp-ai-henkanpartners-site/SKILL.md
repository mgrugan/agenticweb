# Henkan & Partners

Read-only access to Henkan Insights and a library of real A/B tests on CRO and analytics.

Hosted MCP server `https://ikadvbreueptbiefzyhk.supabase.co/functions/v1/site-mcp`, listed in the official MCP registry as `ai.henkanpartners/site`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Henkan Insights** (`data.site_search_insights.search`): Search Henkan Insights articles (guides, research, teardowns) on web analytics, CRO, A/B testing, personalisation, CRM and GEO. Returns titles, categories, one-line summaries and URLs. Use get_insight to read one in full.
- **Find A/B tests** (`data.site_find_ab_tests.search`): Search Henkan's public library of documented A/B tests from real e-commerce sites by keyword (page type, element tested or industry). Returns titles, hypotheses, industries and URLs.
- **Get Henkan contact details** (`data.site_get_contact_details.get`): Get how to contact Henkan & Partners for consulting on analytics, CRO, experimentation, personalisation, CRM or GEO: the contact page and email. Sends nothing.
