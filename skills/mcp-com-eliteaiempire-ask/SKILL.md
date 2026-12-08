# Lumen Ask

Lumen AI answer engine, ask host: read models, pricing and company facts. Read-only.

Hosted MCP server `https://ask.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/ask`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **lumen_models** (`tools.ask_lumen_models.get`): Returns the models offered on the free tier, the exclusion list and a note on how tiers differ. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
- **lumen_about** (`tools.ask_lumen_about.get`): What Lumen does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
- **lumen_pricing** (`tools.ask_lumen_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
- **get_company_info** (`tools.ask_get_company_info.get`): Returns the company name, address, contact and legal page URLs, and the two Lumen products. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
- **list_pricing** (`tools.ask_list_pricing.get`): Returns every plan the pricing pages sell, monthly and yearly, in US dollars. Same table the pricing pages render. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
- **search_site** (`tools.ask_search_site.search`): Keyword search over Lumen's public pages. Returns up to five matching pages with a one-line summary. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
