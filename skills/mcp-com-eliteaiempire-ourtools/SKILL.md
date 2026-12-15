# Our Tools Marketplace

Developer tools, agent skills and reusable SaaS components. BugClass Free $0/mo · Bug-Class Team $15

Hosted MCP server `https://cloud.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/ourtools`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **cloud_catalog** (`shopping.ourtools_cloud_catalog.get`): Returns each section with name, page and a one-line description, read from the same products.json the site publishes. A section that has its own agent API also lists its OpenAPI and MCP URLs. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Each section page lists its own prices; Cloud Cost prices are at https://cloud.eliteaiempire.com/cost/"}.
- **cloud_about** (`shopping.ourtools_cloud_about.get`): What Empire Cloud does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Each section page lists its own prices; Cloud Cost prices are at https://cloud.eliteaiempire.com/cost/"}.
- **cloud_pricing** (`shopping.ourtools_cloud_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Each section page lists its own prices; Cloud Cost prices are at https://cloud.eliteaiempire.com/cost/"}.
- **dns_zone_nameservers** (`shopping.ourtools_dns_zone_nameservers.get`): Get the DNS nameservers and zone configuration. Part of Empire Cloud Edge DNS service.
- **get_checkout_link** (`shopping.ourtools_get_checkout_link.get`): Get the live Stripe payment link for an Empire Cloud Marketplace product (formerly Our Tools Marketplace): pro ($29/mo Agent Skill Pack Pro), lifetime ($199 Agent Skill Pack Lifetime), kit_personal ($99 App Building Kit Personal), kit_team ($399 App Building Kit Team). Returns {url, price_usd, product}; a person opens the url to pay. No session is created by this call.
