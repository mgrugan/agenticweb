# EchoLoisirs

Outings, events, restaurants and bars in French-speaking Belgium, each with a link to its page.

Hosted MCP server `https://www.echoloisirs.be/mcp`, listed in the official MCP registry as `be.echoloisirs/echoloisirs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Chercher des sorties** (`tools.echoloisirs_chercher_sorties.get`): Sorties à venir (concerts, spectacles, expositions, fêtes, marches…) d'une ville belge, entre deux dates ; filtres gratuit, en famille, catégorie, mots-clés. 20 résultats au plus, avec date, lieu et lien de la fiche.
- **Lire une fiche** (`tools.echoloisirs_lire_fiche.get`): Une fiche EchoLoisirs par son numéro (/fiche/{numero}) : titre, dates, adresse, horaires, prix, présentation, lien.
- **Restaurants, cafés et bars ouverts** (`tools.echoloisirs_lieux_ouverts.get`): Restaurants, cafés ou bars d'une ville ouverts un jour à une heure, d'après leurs horaires connus (ceux sans horaires ne sont pas cités). 20 résultats au plus.
