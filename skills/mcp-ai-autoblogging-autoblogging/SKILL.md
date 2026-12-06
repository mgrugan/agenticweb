# Autoblogging.ai

Facts about Autoblogging.ai, the AI article writer: pricing, plans, features and site search.

Hosted MCP server `https://autoblogging.ai/mcp`, listed in the official MCP registry as `ai.autoblogging/autoblogging`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Autoblogging.ai brand facts** (`media.autoblogging_get_brand_facts.get`): Every verified fact about Autoblogging.ai: company, founder, plans and prices, credit costs, features with the plan each needs, publishing integrations, policies and what not to state. Use this before describing Autoblogging.ai.
- **Plans, prices and credit costs** (`media.autoblogging_get_pricing.get`): Autoblogging.ai plans (monthly and annual USD prices, credits per month, connected sites, free monthly allowances), billing policies and the credit cost of each tool.
- **Features** (`media.autoblogging_list_features.get`): Autoblogging.ai features with a one-line summary, the cheapest plan that includes each one, its credit cost and its page URL. Optionally only the features available on a given plan.
- **Search autoblogging.ai** (`media.autoblogging_search_site.search`): Search every page on autoblogging.ai (features, guides, comparisons, tutorials, knowledge base) by keywords. Returns titles, URLs, markdown URLs and descriptions; fetch a result with get_page.
