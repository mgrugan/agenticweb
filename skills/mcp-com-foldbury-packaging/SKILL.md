# Fold Bury Packaging

Custom printed packaging: search the catalog, read order terms, request a quote. No sign-in.

Hosted MCP server `https://foldbury.com/mcp`, listed in the official MCP registry as `com.foldbury/packaging`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search packaging products** (`shopping.packaging_search_products.search`): Search the Fold Bury catalog of custom printed packaging by keyword (for example "mailer box" or "coffee bags"). Returns matching categories and products with page URLs, from-price per unit or "Price on quote", and minimum order. Read-only.
- **List product categories** (`shopping.packaging_list_categories.get`): List every packaging category (box styles, industries and materials) with its page URL, a short description, lowest from-price per unit and product count. Read-only.
- **Get company facts** (`shopping.packaging_get_company_facts.get`): Current business terms and contact details: minimum order, standard and rush production time, how fast a quote request is answered, shipping, included services, price match and how pricing works. Always returns the live values from the company record. Read-only.
- **Get a prefilled quote link** (`shopping.packaging_get_quote_link.get`): Build a link to the Fold Bury quote form with the product and quantity prefilled, for a person to review and submit themselves. The reply says when the quantity is below the minimum order. Sends nothing and stores nothing. Read-only.
