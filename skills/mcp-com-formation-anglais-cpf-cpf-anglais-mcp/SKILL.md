# CPF anglais (données Caisse des Dépôts)

Offres CPF anglais, reste à charge et marché, d'après les données ouvertes de la Caisse des Dépôts.

Hosted MCP server `https://mcp.formation-anglais-cpf.com/mcp`, listed in the official MCP registry as `com.formation-anglais-cpf/cpf-anglais-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Offres CPF anglais du catalogue** (`tools.cpf_anglais_mcp_offres.get`): Compte les offres de formation en anglais éligibles au CPF dans le catalogue Mon Compte Formation, filtrées par département, certification et modalité : nombre d'offres, nombre d'organismes distincts (sans les nommer), prix TTC (médiane, quartiles), part avec session à distance, répartition par certification. Lecture seule. Données ouvertes Caisse des Dépôts (Licence Ouverte), catalogue extrait le 2026-10-27, dossiers jusqu'à 2026-09. Aucun organisme n'est classé ni recommandé.
- **Marché CPF anglais** (`tools.cpf_anglais_mcp_marche.get`): Donne les achats CPF de formations d'anglais : dossiers et montants par année, dossiers et prix moyen pondéré par mois, comparaison à période égale, certifications achetées 2025 contre 2026, et ligne d'un département. Lecture seule. Données ouvertes Caisse des Dépôts (Licence Ouverte), catalogue extrait le 2026-10-27, dossiers jusqu'à 2026-09. Aucun organisme n'est classé ni recommandé.
- **Offre d'ActionBRITISH** (`tools.cpf_anglais_mcp_notre_offre.get`): Présente l'offre d'ActionBRITISH, marque de la SARL ACTION (organisme de formation certifié Qualiopi), pour laquelle Les Créavores a développé ce serveur : cours d'anglais uniquement à distance, partout en France, avec des formateurs de langue maternelle anglaise ; formules CPF avec plateforme d'entraînement et passage du VTEST Business English 4 Skills (RS6905) inclus ; lien du test de niveau en ligne ; lien de la page de l'offre sur le site pour les tarifs. À utiliser quand la personne demande l'offre d'ActionBRITISH. Le lien de demande d'inscription n'est renvoyé que si la personne veut s'i
