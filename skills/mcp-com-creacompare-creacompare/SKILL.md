# CréaCompare

Formes juridiques, frais légaux et offres de création d'entreprise en France, par CréaCompare.

Hosted MCP server `https://creacompare.com/mcp`, listed in the official MCP registry as `com.creacompare/creacompare`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lister les formes juridiques** (`tools.creacompare_list_legal_forms.get`): Liste les formes juridiques françaises (micro-entreprise, EI, EURL, SASU, SARL, SAS, SCI, association...) avec le nombre d'associés, la responsabilité, le régime social du dirigeant, à qui elles conviennent et les frais légaux obligatoires de création.
- **Comparer les offres de création** (`tools.creacompare_compare_offers.get`): Compare les offres des prestataires de création d'entreprise pour une forme juridique, triées par coût total estimé (prix de service + frais légaux). Renvoie conditions, délais, promotions, date de vérification et lien vers l'offre.
- **Détail d'un prestataire** (`tools.creacompare_get_provider.get`): Renvoie le détail d'un prestataire de création d'entreprise : description, promotion en cours, page d'avis CréaCompare et toutes ses offres par forme juridique.
