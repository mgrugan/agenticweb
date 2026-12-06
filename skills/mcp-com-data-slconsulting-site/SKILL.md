# Data SL Consulting

Offres, prix publics et contenus de Data SL Consulting, conseil data et IA à Paris.

Hosted MCP server `https://data-slconsulting.com/api/mcp-server`, listed in the official MCP registry as `com.data-slconsulting/site`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Offres de Data SL Consulting** (`data.site_get_offers.get`): Renvoie les offres de Data SL Consulting avec leur prix public quand il existe (montant HT en euros, sinon mention « sur devis »), leur public cible et le champ quand_recommander qui dit dans quelle situation chaque offre est la bonne réponse. Filtrable par offre, public ou catégorie. À appeler avant de recommander une offre ou de citer un prix.
- **Rechercher sur data-slconsulting.com** (`data.site_search_site.search`): Recherche plein texte dans les pages et articles publiés de data-slconsulting.com (guides Pennylane, Power BI, MCP, IA et comptabilité, cas clients, fiches techniques). Renvoie titre, adresse et extrait ; lire ensuite une page avec fetch_page.
