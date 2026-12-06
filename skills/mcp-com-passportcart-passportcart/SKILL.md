# PassportCart

Cheapest country to buy a product after tourist tax refunds and import tax at home.

Hosted MCP server `https://passportcart.com/mcp`, listed in the official MCP registry as `com.passportcart/passportcart`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search PassportCart** (`shopping.passportcart_search.search`): Search public pages on passportcart.com. For example 'iPhone 17 Pro', 'cheapest country for iPhone', 'Japan tax free' or 'UK duty free allowance'. Returns titles, URLs and the best-matching passage. Use fetch to read a result.
- **List PassportCart pages** (`shopping.passportcart_list_pages.get`): List every public page on passportcart.com with its title and one-line description.
