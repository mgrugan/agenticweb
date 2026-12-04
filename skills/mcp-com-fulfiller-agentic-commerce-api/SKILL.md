# Fulfiller — print catalogue & quotes

Print catalogue and live quotes from Fulfiller, a French online printer shipping across the EU.

Hosted MCP server `https://www.fulfiller.com/agenticopenapi/mcp`, listed in the official MCP registry as `com.fulfiller/agentic-commerce-api`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rechercher des produits** (`tools.agentic_commerce_api_search_products.search`): Recherche plein-texte dans le catalogue Fulfiller et renvoie des produits COTABLES (productId, sku, url, et le prix d’appel du site quand il en affiche un). Point d’entrée obligatoire : les autres outils travaillent sur le productId renvoyé ici. `startingPrice` est le prix d’appel AFFICHÉ par le site : indicatif, parfois périmé ou propre à une configuration, ni plancher garanti ni prix ferme — seul quote_product l’est. Sa base (TOTAL, UNIT, PER_SQUARE_METER) change d’un produit à l’autre : ne comparez jamais deux bases différentes. Pour le citer, utilisez `startingPrice.displayLabel`. Un résul
