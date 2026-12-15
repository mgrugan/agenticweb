# Kiraala

Rent items or rent out yours in Türkiye: electronics, camping gear, baby products, tools and more.

Hosted MCP server `https://mcp.kiraala.com/mcp`, listed in the official MCP registry as `com.kiraala/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Kategorileri listele** (`tools.mcp_list_categories.get`): List Kiraala rental categories and subcategories. Only categories that currently have listed (published, rentable) products are returned. Use the names as search terms in search_products.
- **Kiralık ürün ara** (`tools.mcp_search_products.search`): Search rentable products on Kiraala (Turkey). Each query matches title, description and category names. Pass several alternative queries at once for broad needs (e.g. "having fun at home" → ["playstation", "oyun konsolu", "projeksiyon", "masa oyunu"]); also add likely spelling variants and the Turkish term when the user writes English (e.g. "stroller" → "bebek arabası"). When the user has dates, ALWAYS pass start_date and end_date. end_date is the RETURN day and rental days = end_date − start_date (Saturday → Sunday is 1 day; for the whole weekend use Saturday → Monday). Products rentable in t
- **Adres formu seçenekleri** (`tools.mcp_address_form_options.get`): Province list, or the districts of a province, for the address form card.
