# Aerset · normativa de drones en España

Normativa española de drones con fuente y fecha por regla: pasajes citables, zonas UAS, requisitos.

Hosted MCP server `https://mcp.aerset.com/mcp`, listed in the official MCP registry as `com.aerset/normativa-drones-espana`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar en la normativa** (`tools.normativa_drones_esp_search_regulation.search`): Busca en el corpus normativo de drones de España: BOE, Reglamento (UE) 2019/947, guías de AESA y EASA, y MITECO. Devuelve PASAJES literales con el título del documento, su URL y su fecha — no un resumen y no una conclusión. Úsalo para citar la norma con su fuente y su fecha. Lo que no consta en estas fuentes se cita como «en nuestras fuentes no consta X», nunca como una ausencia en el mundo. Para saber qué trámites exige un vuelo concreto, usa `flight_requirements`. · Searches Aerset's sourced corpus of Spanish drone regulation and returns literal passages, each with its document title, URL an
- **Catálogo de trámites** (`tools.normativa_drones_esp_rules_catalogue.get`): Devuelve el catálogo completo de trámites que Aerset mantiene para volar un dron en España, regla a regla: su código, su título, la autoridad que la exige, las condiciones en las que aplica, el plazo que le atribuimos y si ese plazo está comprobado contra la fuente o no, más la URL de la fuente y la fecha en que se revisó. Es el conjunto sobre el que trabaja `flight_requirements`, publicado para poder citarlo entero. Una regla sin `reviewed_at` no dice nada, y con `lead_time_verified: false` el plazo NO está comprobado. · Returns Aerset's whole catalogue of Spanish drone paperwork, rule by rul
