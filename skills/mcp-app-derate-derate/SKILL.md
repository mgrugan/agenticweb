# DERATE — truck fault codes

Heavy-duty truck SPN/FMI and OBD fault codes: meaning, safe-to-drive verdict, parts and recalls.

Hosted MCP server `https://derate.app/mcp`, listed in the official MCP registry as `app.derate/derate`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search truck fault code / Buscar código** (`tools.derate_buscar_codigo.get`): Search DERATE's 56-code heavy-truck library by SPN/FMI, P-code or free text. Returns severity, derates yes/no, meaning, part and estimated part-price range, and the page URL. / Busca en la biblioteca de códigos de DERATE.
- **Truck recalls / Retiros de camión** (`tools.derate_retiros_de_camion.get`): How to check heavy-truck safety recalls (NHTSA-based), with per-make source links for Freightliner, Volvo, Kenworth, Peterbilt, International, Mack and Western Star. / Cómo revisar retiros de seguridad.
- **Data quality notes / Notas de calidad de datos** (`tools.derate_get_data_notes.get`): DERATE dataset notes: code count, sources, known gaps, license (CC BY 4.0), how to cite and download URLs. / Notas de calidad, licencia y cómo citar.
- **Search guides and news / Buscar guías y noticias** (`tools.derate_search_guides.search`): Search DERATE's truck-driver guides and trucking news (derate, DEF, emissions, recalls, enforcement, market). Returns title, quick answer and derate.app URL. / Busca en las guías y noticias de DERATE.
- **Search the fault code library** (`tools.derate_search_fault_code_library.search`): Full-text search over DERATE's public diesel truck fault-code library by code, system, dashboard light or symptom words. Returns a list of matching entries with code, title, severity, system and the canonical public URL.
- **List supported engine families** (`tools.derate_list_supported_engine_famili.get`): List the diesel truck engine families and code protocols DERATE interprets (J1939 SPN/FMI and OBD-II), so an agent knows whether a given truck is covered before looking up a code.
