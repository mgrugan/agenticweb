# Elvin Ai Public Information

Read-only Elvin Ai product catalog and keyword search over public buyer FAQs.

Hosted MCP server `https://elvinling.com/mcp`, listed in the official MCP registry as `com.elvinling/public-information`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read public catalog** (`shopping.public_information_get_catalog.get`): Return Elvin Ling’s published product catalog from https://elvinling.com/catalog.json. Read-only; does not purchase, book, or submit data. Merchant pages show final terms.
- **Search product catalog and buyer FAQ** (`shopping.public_information_search_public_info.search`): Search published product descriptions and FAQ by keyword, in memory. Return matching public entries and sources only. No customer details, checkout, booking or web browsing; do not supply secrets or personal information.
