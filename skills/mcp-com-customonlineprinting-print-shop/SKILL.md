# Custom Online Printing

Business cards, flyers, menus and more at exact US prices with shipping. Order and pay by link.

Hosted MCP server `https://customonlineprinting.com/mcp`, listed in the official MCP registry as `com.customonlineprinting/print-shop`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List products** (`tools.print_shop_list_products.get`): List the printed products we sell (optionally one category) with slug, name, category, short description, starting price (printing + standard US shipping, file check included) and page URL. Also returns the category list. Then call get_product_options with a slug.
- **Get product options** (`tools.print_shop_get_product_options.get`): Get the valid options for one product: option keys with allowed values (ids and labels), allowed quantities, whether every combination is sold, specs, price range, and printFile: the finished size, the file size to design at, bleed, safe margin and pages. Use the option keys and value ids when calling get_quote.
