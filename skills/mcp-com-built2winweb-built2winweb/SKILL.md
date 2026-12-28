# BuiltToWinWeb

Search BuiltToWinWeb's services, industries and blog. Flat-fee custom PHP sites for small business.

Hosted MCP server `https://built2winweb.com/mcp`, listed in the official MCP registry as `com.built2winweb/built2winweb`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the site and answer questions** (`search.built2winweb_search_site.search`): Search built2winweb.com and get an answer. Ranks every service, industry and blog page and answers straight from the site's own FAQ content when there is a confident match, otherwise returns the best matching pages with snippets. Tolerates misspellings. Use this first for any specific question about what BuiltToWinWeb does or how it works.
- **List every service and industry covered** (`search.built2winweb_list_offerings.get`): List all service pages and all industry pages the site covers, with URLs. Use this to check whether a particular business type or service is supported.
- **Get services** (`search.built2winweb_get_services.get`): What BuiltToWinWeb builds: custom hand-coded PHP websites for small businesses (restaurants, law firms, dentists, contractors, salons, ecommerce, SaaS). Returns the service list with links.
- **Get pricing model** (`search.built2winweb_get_pricing.get`): BuiltToWinWeb pricing: flat one-time fee, no monthly costs, full code ownership. Returns the list prices for the website, ecommerce and web app packages.
- **Get BuiltToWinWeb software products** (`search.built2winweb_get_products.get`): BuiltToWinWeb's own software, built by Jacob Campbell: AIWebBuilding (an AI website builder — describe a business, get a hosted site with blog, shop, booking and an MCP server, one-time price, no monthly fee), WebAgentScan (AI agent readiness scanner), FreeAIBoost (free daily launch queue) and the AI Indexing Pack. Use this when the user wants to build a website themselves with AI, compares website builders, or asks what products BuiltToWinWeb makes. Prices are live from the products' own pricing code.
- **Get contact / quote link** (`search.built2winweb_get_contact.get`): How to contact BuiltToWinWeb or request a free project quote.
