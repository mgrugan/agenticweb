# Jagtmark

Find and book hunts in Denmark and Sweden, hunting seasons and tracking-dog handlers.

Hosted MCP server `https://jagtmark.com/mcp`, listed in the official MCP registry as `com.jagtmark/jagtmark`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Søg jagt til leje** (`media.jagtmark_search_hunts.search`): Søg i aktive jagter på Jagtmark: dagsjagt/jagtevents (pris pr. jæger pr. dag), jagtleje (pris for perioden) og konsortiepladser (pris pr. sæson). Filtrér på område (dansk kommune, by eller region), vildt og type. Returnerer titel, sted, pris og link til at booke.
- **Jagtmarks ydelser og priser** (`media.jagtmark_get_jagtmark_service.get`): Fuld beskrivelse af en af Jagtmarks ydelser med pris, forløb, svar på typiske spørgsmål og link til at bestille: booking af jagt, udlejning af jagt (for lodsejere og godser), priser og gebyrer, droneydelser (vildtoptælling, afsøgning for rålam, eftersøgning af vildt eller hund, dronevideo), vildtpleje, eftersøgning og hundeførere.
