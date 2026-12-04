# Printags shop

Prepare a cart of printed PVC, NFC and wood cards on the Printags shop; no account needed.

Hosted MCP server `https://studio.printags.com/mcp`, listed in the official MCP registry as `com.printags/shop`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lister les cartes du Studio** (`shopping.shop_list_products.get`): Catalogue du Studio : cartes PVC avec ou sans NFC, MIFARE. À appeler d'abord : jamais de slug ni de prix de mémoire. Renvoie `products` : slug (à citer partout), nom, puce, quantités min et max, paliers de prix HT (dégressifs), `encodable` (la puce accepte un lien ou un texte).
