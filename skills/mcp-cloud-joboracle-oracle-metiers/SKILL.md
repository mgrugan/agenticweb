# Oracle des métiers (Québec)

Comparer métiers, compétences et formations au Québec avec sources et liens à vérifier.

Hosted MCP server `https://joboracle.cloud/mcp`, listed in the official MCP registry as `cloud.joboracle/oracle-metiers`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search** (`tools.oracle_metiers_search.search`): Recherche groupée. Lire raison_correspondance et limite avant de répondre. Le premier métier indique ses formations, niveaux et statuts. Une mention peut viser un autre rôle.
- **couverture_donnees** (`tools.oracle_metiers_couverture_donnees.get`): Ce que l’Oracle sait et ignore. Sans id, inventaire global. Avec id, fiche métier ou extraction du programme.
- **lister_metiers** (`tools.oracle_metiers_lister_metiers.get`): Les 130 métiers de l'oracle, avec leurs programmes, normes et fiches.
- **section** (`tools.oracle_metiers_section.get`): Une même section des fiches pour tous les métiers (ex. sst, outils, situations), pour comparer un thème. Sans clé : les clés.
- **ecarts** (`tools.oracle_metiers_ecarts.get`): Le métier face à sa formation : tâches et situations qu'aucune compétence ne rattache, et la couverture analysée (couvert, partiel, aucun ; compétences jamais atteintes). Sans noeud : les métiers analysés.
- **scenario** (`tools.oracle_metiers_scenario.get`): Démarches prêtes à suivre (pédagogie, orientation, comparaisons, audit d'un lien…). Sans nom : la liste ; avec nom et arguments : la démarche.
