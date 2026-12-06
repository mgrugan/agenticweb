# Callejear France

Search 2.19M French street records, IRIS-level amenities and commune-level risk codes.

Hosted MCP server `https://callejear.fr/api/mcp`, listed in the official MCP registry as `com.callejear/france`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Couverture de la France** (`search.france_callejear_get_coverage.get`): Périmètre du catalogue national de Callejear.fr, définitions des données, lacunes de collecte et limites des sources. Les nombres de rues et de communes ne prouvent ni la publication ni l’indexation des pages correspondantes.
- **Chercher une commune** (`search.france_callejear_search_communes.search`): Trouver une commune et son code INSEE, étape préalable à la recherche d’une rue. Les homonymes se distinguent par leur département. Les noms sont ceux du catalogue local et peuvent être anciens.
