# Programme TV Noël

Recherche de téléfilms de Noël et de leurs diffusions TV, en lecture seule, horaires Europe/Paris.

Hosted MCP server `https://www.programme-tv-noel.com/mcp`, listed in the official MCP registry as `com.programme-tv-noel/telefilms`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **obtenir_film** (`tools.telefilms_obtenir_film.get`): Obtenir la fiche d’un film public par son identifiant issu de rechercher_films et ses prochaines diffusions à partir de maintenant en Europe/Paris, triées chronologiquement. page et limite paginent uniquement les diffusions. film:null signifie absent ou masqué. Une liste vide ne prouve pas l’absence de rediffusion future.
- **lister_chaines** (`tools.telefilms_lister_chaines.get`): Lister les chaînes enregistrées et leurs identifiants pour préparer un filtre (par exemple TF1 et M6). Ne garantit pas la disponibilité de leur programme sur une période. Paginer avec page_suivante.
