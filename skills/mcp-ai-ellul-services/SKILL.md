# ai.ellul/services

ellul.ai: an agency's fixed prices, what other agencies publish, and a quote request.

Hosted MCP server `https://ellul.ai/mcp`, listed in the official MCP registry as `ai.ellul/services`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ellul.ai services** (`tools.services_search_services.search`): Find ellul.ai services by what a business needs (for example 'hacked website', 'suspended Google Business Profile', 'CRM migration'). Returns each match's fixed price in GBP, how it is charged, how long it takes and its page. ellul.ai is an agency that does the work in-house for a fixed price agreed in writing; it is for businesses buying a service, not a job board.
- **What agencies publish as their price** (`tools.services_get_market_prices.get`): What agencies publish as their price for a kind of work (for example 'seo', 'ppc', 'web-design'): the median, the middle half and every published price with the agency's page it was read from. Call with no service to list the kinds of work covered.
