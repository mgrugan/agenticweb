# The Warehouse

Belgian mobile car maintenance: coverage, prices, availability and booking links (read-only).

Hosted MCP server `https://thew-api-proxy.dealflow-app.workers.dev/mcp`, listed in the official MCP registry as `be.thewarehouse/care`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prix de départ de chaque service** (`tools.care_prix_a_partir_de.get`): Prix « à partir de » TTC de chaque service (déplacement compris), sans connaître la voiture.
- **Créneaux disponibles** (`tools.care_creneaux_disponibles.get`): Prochains créneaux libres (demi-journées) du mécanicien. Les prestations courtes (batterie, diagnostic, ampoules, essuie-glaces) ont parfois plus de choix.
