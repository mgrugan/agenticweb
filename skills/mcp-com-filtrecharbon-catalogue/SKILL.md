# FiltreCharbon

Search FAC charcoal filters, check specifications and prepare a checkout link for France or Belgium.

Hosted MCP server `https://filtrecharbon.com/mcp`, listed in the official MCP registry as `com.filtrecharbon/catalogue`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Trouver un filtre / Find a filter** (`search.catalogue_trouver_filtre.get`): Recherche une référence exacte de filtre ou d’appareil dans le catalogue FAC. Returns up to 3 catalogue matches, dimensions, price and confidence. Catalogue matches require verification; preserve the full E-Nr suffix. Do not send personal information or photographs to this text-only tool.
- **Détails du filtre / Filter details** (`search.catalogue_details_filtre.get`): Consulte les caractéristiques publiques, les références associées, le prix et le stock du catalogue. Unknown dimensions stay unknown. No access to customer or order data.
