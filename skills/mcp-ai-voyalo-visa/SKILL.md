# Voyalo visa readiness

Visa routes, document checklists with verification status, and a Schengen passport check.

Hosted MCP server `https://voyalo.ai/api/mcp`, listed in the official MCP registry as `ai.voyalo/visa`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List visa routes for a home country** (`tools.visa_list_visa_routes.get`): Call this first when a traveller asks about getting a visa from their country and you do not yet know which destinations Voyalo covers. Lists the destinations and visa types Voyalo has guides for, for travellers applying from a given home country (for example Algeria, Morocco, Nigeria, Pakistan). Accepts an ISO 3166 alpha-2 code or a country name.
- **Voyalo services, prices and privacy** (`tools.visa_get_voyalo_services_and_pric.get`): Call this when a traveller asks what Voyalo offers, how much it costs, which countries it covers, or how uploaded documents are stored and deleted. Returns Voyalo's services with links, the live public prices (DZD in Algeria, USD elsewhere), the home countries covered and a privacy summary.
