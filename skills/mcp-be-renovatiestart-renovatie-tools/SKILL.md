# Renovatiestart

Vlaamse renovatiegidsen en rekentools voor budget, premies, thuisbatterijen en financiering.

Hosted MCP server `https://renovatiestart.be/mcp`, listed in the official MCP registry as `be.renovatiestart/renovatie-tools`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_content** (`tools.renovatie_tools_search_content.search`): Zoek in publieke renovatie-informatie voor Vlaanderen. Geeft canonieke bronnen; lees de pagina en primaire bronnen voor veranderlijke regels.
- **calculate_premie** (`tools.renovatie_tools_calculate_premie.get`): Indicatieve Mijn VerbouwPremie voor eigenaar-bewoners in Vlaanderen. Regels oktober 2026; controleer actuele overheidsvoorwaarden. Geen aanvraag of toekenning. Zonder factuur volgt het maximum.
- **calculate_battery** (`tools.renovatie_tools_calculate_battery.get`): Batterijscenario met eigen zonnestroom vóór verliezen, vaste tarieven en degradatie. Geen dynamische handel, capaciteitstarief of financiering. Geen dimensioneringsadvies.
- **calculate_finance** (`tools.renovatie_tools_calculate_finance.get`): Vooraf te financieren bedrag en vaste maandtermijn. Trek premie alleen af als al ontvangen. Nominale jaarrente, geen JKP, dossierkosten of latere aflossing.
