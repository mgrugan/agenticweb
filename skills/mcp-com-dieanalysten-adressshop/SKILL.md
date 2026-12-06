# dieAnalysten Adressshop

German company address shop: search industries, count target groups, get prices. Aggregated data.

Hosted MCP server `https://www.dieanalysten.com/mcp`, listed in the official MCP registry as `com.dieanalysten/adressshop`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Branchen suchen / Search industries** (`shopping.adressshop_branchen_suchen.get`): Branchen finden, die im Adressshop verfügbar sind (Stichwort oder Branchengruppe). Ohne Angabe: die Branchengruppen. / Finds industries available in the address shop by keyword or group.
- **Konfigurator-Link / Configurator link** (`shopping.adressshop_konfigurator_link.get`): Link zum Konfigurator des Shops (Zielgruppe wählen, Preis sehen, bestellen) und zu den kostenlosen Probeadressen. Liefert nur öffentliche Shop-Adressen, keine Firmendaten. / Returns links to the shop configurator and the free sample addresses. No company data.
