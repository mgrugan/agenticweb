# Plairsoft

Airsoft games, events and fields in Spain, Portugal, Colombia and Brazil, from plairsoft.com.

Hosted MCP server `https://mcp.plairsoft.com/mcp`, listed in the official MCP registry as `com.plairsoft/airsoft`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar partidas de airsoft** (`tools.airsoft_buscar_partidas.get`): Use when someone wants to play airsoft (partidas, jogos) in a city, province/state or country covered by Plairsoft: Spain, Portugal, Colombia and Brazil, optionally between dates or under a price. Returns up to 5 upcoming games with local date and time, field, place, price, free spots, status, a «ref» for ver_partida and the link to each game on plairsoft.com, where sign-up and payment happen, plus a link to every game in the area. For milsims, tournaments and other events there is buscar_eventos; to discover fields, buscar_campos.
- **Buscar eventos de airsoft (milsims, tacsims, torneos…)** (`tools.airsoft_buscar_eventos.get`): Use when someone looks for airsoft events (milsim, tacsim, tournaments, courses, special games) in Spain, Portugal, Colombia or Brazil, by place, type or dates. Returns up to 5 events with dates, type, organizer, venue, starting price, free spots, status, a «ref» for ver_evento and the link to each event on plairsoft.com, where tickets are bought, plus a link to the country's event listing. For regular games at a field there is buscar_partidas.
