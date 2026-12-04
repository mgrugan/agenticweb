# Kranli

New Swiss building permit applications by municipality and trade (last 90 days, official sources).

Hosted MCP server `https://kranli.ch/mcp`, listed in the official MCP registry as `ch.kranli/permis-construire`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search building permit applications / Chercher des demandes de permis** (`tools.permis_construire_chercher_demandes.get`): Search new building permit applications published in Switzerland (Kranli, official publications of the last 90 days) by municipality or canton, trade and period, newest first. Each application comes with its date, municipality, official description, status, trades, link to the official publication, source and mandatory notice ("formule"). / Cherche les nouvelles demandes de permis de construire publiées en Suisse (publications officielles des 90 derniers jours), par commune ou canton, métier et période, les plus récentes d’abord, avec le lien officiel, la source et la formule de chaque demande
- **Trades / Métiers** (`tools.permis_construire_metiers.get`): List the eleven trade families used by Kranli (heating and heat pumps, solar, windows, roofing, facades, interior, outdoor and pools, new build, civil engineering, electrical, balconies and lifts) with their identifiers and recent counts. / Les onze familles de métiers de Kranli, avec leurs identifiants et leurs demandes récentes.
- **Weekly summary / Résumé de la semaine** (`tools.permis_construire_resume_semaine.get`): Number of building permit applications of the last 7 days, by canton and by trade. / Le nombre de demandes de permis de construire des 7 derniers jours, par canton et par métier.
