# FSH Labs laser cutting

Price and order laser-cut parts and engraved products from FSH Labs. No account or key.

Hosted MCP server `https://www.fshlabs.com/mcp`, listed in the official MCP registry as `com.fshlabs/fsh-labs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Materials, limits, lead time and policies** (`shopping.fsh_labs_get_catalog.get`): What FSH Labs laser cuts, in which materials and thicknesses, the size limits, the order minimum, the lead time and the codes a quote can come back with. Start here.
- **Parts that need no drawing** (`shopping.fsh_labs_list_templates.get`): Parametric parts the shop cuts from dimensions alone, with no drawing. Each lists its parameters with defaults and limits. Use quote_template to price one, and create_order with kind laser-template to order it. For a person with no CAD file.
- **Personalized products** (`shopping.fsh_labs_list_products.get`): Products the shop supplies and marks with the person's text, each with its colours, price by quantity, fonts and text limits. Use quote_product to price one with their text, and create_order with kind personalize to order it. There is no order minimum on these.
