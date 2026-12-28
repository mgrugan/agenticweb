# TranslateAI

AI translation: read plans, pricing and product facts. Read-only, no sign-up.

Hosted MCP server `https://translateai.art/mcp`, listed in the official MCP registry as `art.translateai/translateai`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **myaiceo_plans** (`shopping.translateai_myaiceo_plans.get`): Returns the public plans in display order with price, billing period and monthly AI limits, plus the names of the integrations a workspace can connect. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://myaiceo.org/pricing"}.
- **myaiceo_support_plans** (`shopping.translateai_myaiceo_support_plans.get`): Returns each Support plan with its monthly price and what it includes. The rows are the ones the Support page renders, so the two cannot drift apart. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://myaiceo.org/pricing"}.
- **myaiceo_about** (`shopping.translateai_myaiceo_about.get`): What MyAICEO does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://myaiceo.org/pricing"}.
- **myaiceo_pricing** (`shopping.translateai_myaiceo_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://myaiceo.org/pricing"}.
- **myaiceo_translate_languages** (`shopping.translateai_myaiceo_translate_languages.get`): Returns supported languages for document translation. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://myaiceo.org/pricing"}.
