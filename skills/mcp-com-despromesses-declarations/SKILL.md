# DesPromesses

Déclarations sourcées des candidats à la présidentielle française 2027 (lecture seule).

Hosted MCP server `https://despromesses.com/mcp`, listed in the official MCP registry as `com.despromesses/declarations`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Fiche d'une déclaration** (`tools.declarations_fiche_declaration.get`): Détail d'une déclaration : citation exacte, contexte, date, source et copie archivée, historique des formulations.
- **Lister les candidats** (`tools.declarations_lister_candidats.get`): Tous les candidats référencés, par ordre alphabétique : identifiant, parti, statut de candidature, nombre de déclarations publiées.
- **Lister les thèmes** (`tools.declarations_lister_themes.get`): Les thèmes du site, avec leur identifiant et leur nombre de déclarations publiées.
- **Rechercher des déclarations** (`tools.declarations_rechercher_declarations.get`): Recherche dans les déclarations publiées (les plus récemment publiées d'abord), 20 par page. Tous les filtres sont facultatifs.
