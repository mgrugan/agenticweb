# Facadia External Cladding and AAC

Search Facadia External Cladding and AAC panels, check AUD prices and request Victorian quotes.

Hosted MCP server `https://facadia.com.au/mcp`, listed in the official MCP registry as `au.com.facadia/facadia`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`search.facadia_search_products.search`): Search Facadia External Cladding and AAC products (CSR Hebel, Eastland, Bestari, Nasahi, James Hardie, Cemintel, Rondo, Promat and accessories). Filter by text, category, brand or stock tier. Returns SKUs, sizes, pack sizes, prices ex and inc GST (AUD), CodeMark certificates where published, product page and stock tier (core_next_day_metro or live_stock_check).
- **Estimate delivery** (`search.facadia_estimate_delivery.get`): Delivery estimate for a Victorian site by postcode (or suburb) and items (SKUs or item types such as "accessories" or "panels"). Melbourne metro, including Frankston: accessories from $220 inc GST; panels, sheets and boards by crane truck, quoted from $660 inc GST. Regional Victoria and the Mornington Peninsula are quoted. Victoria only.
- **Ask Facadia Trade Desk** (`search.facadia_ask_trade_desk.get`): Read-only: send a plain-English materials pricing, Victorian delivery, CodeMark/BAL compliance, or quote brief to Facadia Trade Desk (published AUD prices only, same engine as POST /a2a). Never submits a quote request or sends email. To submit, call submit_quote_request after obtaining the customer's explicit approval.
