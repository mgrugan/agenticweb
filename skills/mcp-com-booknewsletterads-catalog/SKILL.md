# Book Newsletter Ads

Search public newsletter ad prices and send an inquiry. No account required.

Hosted MCP server `https://booknewsletterads.com/mcp`, listed in the official MCP registry as `com.booknewsletterads/catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search newsletters** (`media.catalog_search_newsletters.search`): Search the public newsletter sponsorship catalog. Returns id, name, a short description, audience, subscribers, language, countries, categories, ad types, the USD price range, and the page URL on booknewsletterads.com. Hidden and opted-out newsletters are not included. Publisher emails, phone numbers, and contact names are not included. Prices are the publisher's public list prices in USD. An inquiry is how an advertiser asks about a placement: call send_inquiry. We pass it to the publisher, who replies to the advertiser directly.
- **List categories** (`media.catalog_list_categories.get`): List the categories, languages, ad types, and countries actually in the public catalog. Counts are newsletters, not offers. Use the names and codes as search_newsletters filters. Ad types: Primary is the header or lead slot, Mid is inside the issue, Dedicated is a full send, Classified is a short text listing.
