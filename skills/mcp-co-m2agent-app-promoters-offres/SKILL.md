# Offres Neuf by M2

Logements neufs des promoteurs partenaires de M2 : programmes, lots, prix et disponibilités.

Hosted MCP server `https://app-promoters.m2agent.co/mcp/offres`, listed in the official MCP registry as `co.m2agent.app-promoters/offres`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rechercher des logements neufs** (`tools.offres_search_lots.search`): Recherche des logements neufs (lots) dans le catalogue des programmes partenaires de M2, et les affiche sous forme de liste. Critères : ville, typologie (T2, T3...), budget, surface, extérieur (terrasse, balcon...), date de livraison, promoteur. Par défaut seuls les lots disponibles sont renvoyés, triés par prix croissant. `reliability` indique la fraîcheur du statut (`low` : statut ancien). Sans résultat, les critères ne sont pas modifiés : des pistes d'élargissement sont proposées dans `relaxations`. Renvoie un `search_id` identifiant la recherche.
- **Lister les villes avec des logements** (`tools.offres_list_cities.get`): Liste les villes du catalogue où des logements disponibles correspondent aux critères (typologie, budget, surface, extérieur, livraison, dispositif, promoteur), avec leur département, leur nombre de programmes et de lots et leur prix minimum. Le paramètre `departments` restreint la liste à des départements (ex. ["13", "83", "84"] pour la Provence).
- **Lister les promoteurs** (`tools.offres_list_promoters.get`): Liste les promoteurs partenaires de M2 présents dans le catalogue, avec leur nombre de programmes et de lots disponibles.
