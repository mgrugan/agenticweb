# horoscoop.app

Nederlandstalige horoscopen: dag, week, maand en jaar per sterrenbeeld, match, maan en hemel.

Hosted MCP server `https://horoscoop.app/mcp`, listed in the official MCP registry as `app.horoscoop/horoscoop`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Daghoroscoop** (`tools.horoscoop_daghoroscoop.get`): De daghoroscoop van horoscoop.app voor een sterrenbeeld: de volledige tekst voor vandaag of een gekozen datum (Nederlandse tijd), met de link naar de pagina.
- **Weekhoroscoop** (`tools.horoscoop_weekhoroscoop.get`): De weekhoroscoop van deze week voor een sterrenbeeld: titel en eerste alinea. De volledige tekst staat op de gelinkte pagina (gratis account).
- **Maandhoroscoop** (`tools.horoscoop_maandhoroscoop.get`): De maandhoroscoop van deze maand voor een sterrenbeeld: titel en eerste alinea. De volledige tekst staat op de gelinkte pagina (gratis account).
- **Jaarhoroscoop** (`tools.horoscoop_jaarhoroscoop.get`): De jaarhoroscoop van een sterrenbeeld: titel en kern, met de link naar de volledige jaarhoroscoop.
- **Match tussen twee sterrenbeelden** (`tools.horoscoop_match.get`): Hoe twee sterrenbeelden samengaan: score van 1 tot 5, de sfeer, in de liefde, in vriendschap en waar het schuurt.
- **Hemel van vandaag** (`tools.horoscoop_hemel_vandaag.get`): De stand van de hemel nu, berekend met Swiss Ephemeris: in welk teken zon en maan staan, de maanfase, welke planeten retrograde lopen en de eerstvolgende volle en nieuwe maan.
