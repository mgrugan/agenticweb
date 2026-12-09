# Kaio

Find and book local businesses in Italy on Kaio: real free times, booking, online payment link.

Hosted MCP server `https://api.website.prod.akaion.com/mcp/kaio`, listed in the official MCP registry as `com.akaion/kaio`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search businesses** (`media.kaio_search_kaio_businesses.search`): Find businesses in Italy that can be booked online with Kaio, best match first (up to 20). Each result has name, slug (pass it to the other tools), kind, address, Google rating, phone, website, Maps link, booking page, online shop, opening hours and services as 'name · minutes · price'. Next: get_kaio_business for service ids.
