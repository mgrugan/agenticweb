# B.R.M Chronographes - Watch Configurator

Configure, price, render and order a made-to-order B.R.M watch (French manufacture). No auth.

Hosted MCP server `https://api.brm-chronographes.com/mcp`, listed in the official MCP registry as `com.brm-chronographes/configurator`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List configurable B.R.M models** (`shopping.configurator_list_models.get`): Returns the configurable watch models with base price (EUR incl. French VAT), diameter and a rendered picture of the default configuration.
- **List B.R.M watches in stock, ready to ship** (`shopping.configurator_list_in_stock_watches.get`): Lists the B.R.M watches that are in stock and ship right away, as listed on brm-chronographes.com: name, reference, collection, price in the billing currency of the DELIVERY country (French VAT inside the EU, 0% VAT outside the EU with duties payable by the buyer; same rule as quote_configuration), image, product page link (product_url, where the user can buy the watch) and the delivery window B.R.M publishes for watches in stock, which is an estimate and not a fixed delivery date. Watches already sold or reserved are not listed. Optional filters: collection or model name, and max_price in the
