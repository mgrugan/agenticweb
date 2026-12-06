# PhotoSafe

PhotoSafe backs up your photos encrypted on your own device, so nobody — including us — can look at 

Hosted MCP server `https://photosafe.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/photosafe`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **photosafe_security** (`tools.photosafe_photosafe_security.get`): Returns the key-derivation rounds and labels from the crypto module, plus links to download the command-line client and the module source. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://photosafe.eliteaiempire.com/pricing"}.
- **photosafe_about** (`tools.photosafe_photosafe_about.get`): What PhotoSafe does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://photosafe.eliteaiempire.com/pricing"}.
- **photosafe_pricing** (`tools.photosafe_photosafe_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://photosafe.eliteaiempire.com/pricing"}.
- **get_company_info** (`tools.photosafe_get_company_info.get`): Company, product, contact page and policy links. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://photosafe.eliteaiempire.com/pricing"}.
- **list_pricing** (`tools.photosafe_list_pricing.get`): Every plan with monthly and yearly price in USD cents and dollars. Yearly is 10x monthly. Matches the /pricing page. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://photosafe.eliteaiempire.com/pricing"}.
- **get_checkout_link** (`tools.photosafe_get_checkout_link.get`): Returns a hosted Stripe Checkout URL (cs_live_) for plan safe, vault or family, monthly or yearly. Falls back to the pricing page URL when checkout is unavailable. Nothing is charged until a person pays. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://photosafe.eliteaiempire.com/pricing"}.
