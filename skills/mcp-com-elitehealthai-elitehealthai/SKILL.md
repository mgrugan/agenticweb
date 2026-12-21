# Your AI Health Assistant | EliteHealthAI

EliteHealthAI. General wellness information and questions to prepare for your doctor.

Hosted MCP server `https://elitehealthai.com/mcp`, listed in the official MCP registry as `com.elitehealthai/elitehealthai`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **doctor_supplement_list** (`tools.elitehealthai_doctor_supplement_list.get`): Returns the display name of every supplement the facts tool covers. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://elitehealthai.com/pricing"}.
- **doctor_about** (`tools.elitehealthai_doctor_about.get`): What EliteHealthAI does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://elitehealthai.com/pricing"}.
- **doctor_pricing** (`tools.elitehealthai_doctor_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://elitehealthai.com/pricing"}.
- **doctor_get_company_info** (`tools.elitehealthai_doctor_get_company_info.get`): Operator, address, support email and phone, and the links to pricing, privacy, terms and refund pages. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://elitehealthai.com/pricing"}.
- **doctor_list_pricing** (`tools.elitehealthai_doctor_list_pricing.get`): Medical Pro, Fitness + Wellness and All Access, monthly and yearly (yearly is ten times monthly), plus the free account trial. Read from the live Stripe prices. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://elitehealthai.com/pricing"}.
- **doctor_get_checkout_link** (`tools.elitehealthai_doctor_get_checkout_link.get`): Returns the link to open for a plan. Opening it creates a Stripe Checkout page; nothing is charged by this call. General wellness information, not medical care. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://elitehealthai.com/pricing"}.
