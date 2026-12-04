# Destockage Habitat

Offres de matériaux et d'équipements de l'habitat en déstockage en France : prix, stock, retrait.

Hosted MCP server `https://www.destockage-habitat.com/mcp`, listed in the official MCP registry as `com.destockage-habitat/catalogue`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Chercher des offres** (`finance.catalogue_search_products.search`): Cherche des offres de matériaux de construction, bricolage et aménagement en déstockage vendues sur destockage-habitat.com (France), par mots-clés (nom, marque, référence, EAN), catégorie, prix, mode de livraison ou code postal. Rend le prix particulier TTC, le stock, les villes de retrait et le lien vers la fiche, où se fait l'achat. Les offres réservées aux professionnels sortent sans prix.
- **Lister les catégories** (`finance.catalogue_list_categories.get`): Liste les catégories du catalogue de destockage-habitat.com et leur nombre d'offres, un niveau à la fois : sans parent, les catégories de premier niveau ; avec parent, ses sous-catégories. Le path rendu se passe tel quel en category à search_products, ou en parent pour descendre d'un niveau.
