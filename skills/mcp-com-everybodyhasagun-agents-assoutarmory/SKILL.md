# AssOutArmory Gag Shop Catalog

Read-only catalog of AssOutArmory comedy printables and novelty desk toys. Jokes only.

Hosted MCP server `https://agents.everybodyhasagun.com/mcp`, listed in the official MCP registry as `com.everybodyhasagun.agents/assoutarmory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List products** (`shopping.assoutarmory_list_products.get`): List AssOutArmory gag products (comedy printables and novelty desk toys). Optional filters. Read-only. Agents never pay: give the human the checkout_url (or checkout_options alternative).
- **Get product** (`shopping.assoutarmory_get_product.get`): Get one product by id, including checkout_url (Etsy, primary; human approval required) and, where available, alternate_checkout_url / checkout_options (PayPal).
