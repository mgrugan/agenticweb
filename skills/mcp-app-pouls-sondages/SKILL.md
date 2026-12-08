# Pouls · sondages présidentielle 2027

Sondages présidentielle 2027 agrégés : moyennes, marges, tendances, duels.

Hosted MCP server `https://pouls.app/mcp`, listed in the official MCP registry as `app.pouls/sondages`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Moyenne des sondages · premier tour** (`tools.sondages_get_polling_average.get`): Classement de premier tour de la présidentielle française 2027 (French presidential election polls) : moyenne pondérée des sondages récents, marge d'erreur, tendance par candidat et évolution sur 6 mois.
- **Évolution des intentions de vote** (`tools.sondages_get_trend.get`): Évolution des moyennes de premier tour dans le temps, par candidat, avec la marge à chaque relevé.
- **Duels de second tour** (`tools.sondages_get_runoff_polls.get`): Face-à-face de second tour réellement mesurés par les instituts, avec marges et écart significatif ou non. Aucune projection ni report de voix.
- **Derniers sondages** (`tools.sondages_list_recent_polls.get`): Sondages individuels récents de premier tour : institut, commanditaire, dates de terrain, échantillon, hypothèse testée et résultats bruts.
