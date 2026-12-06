# Passport Sorted: passport & visa photo rules

Official passport and visa photo rules for 27 documents, with sources and check dates.

Hosted MCP server `https://passportsorted.com/mcp`, listed in the official MCP registry as `com.passportsorted/photo-rules`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_photo_specs** (`tools.photo_rules_list_photo_specs.get`): List every passport, visa and ID photo spec we publish (including the US online passport renewal and DV lottery): id, country, document, size in mm and whether we make the photo (US$8.99 file; the check is free) or only check it.
- **list_products** (`tools.photo_rules_list_products.get`): List every product Passport Sorted sells: prices in US dollars and Kenyan shillings (Paystack charges in KES), what you get, and the page URL. Checking a photo is free. Other products are paid one-offs, not subscriptions.
