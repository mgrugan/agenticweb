# Nuvospec lighting control panels

Nuvospec lighting control panels: search products, check part numbers and make quote links.

Hosted MCP server `https://www.nuvospec.com/mcp`, listed in the official MCP registry as `com.nuvospec/nuvospec`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How to help a buyer** (`search.nuvospec_get_agent_guidance.get`): Read first. The rules for answering about Nuvospec products and the steps to request a quote for a buyer.
- **Search nuvospec.com** (`search.nuvospec_search_site.search`): Search products, part numbers, ordering codes, specifications, guides and FAQ answers. Returns up to 10 results in Markdown, each with its page address.
- **List products** (`search.nuvospec_list_products.get`): Every Nuvospec product family with its series, one-line summary and page address. Use get_product for the details.
- **Get a product** (`search.nuvospec_get_product.get`): One product's full description: features, specifications, ordering code, applications and datasheet links.
- **Contactor panel ordering codes** (`search.nuvospec_get_ordering_codes.get`): How to build a CTRL-PNL or CTRL-ECO lighting contactor panel part number: choosing the series, every ordering code and what it means.
