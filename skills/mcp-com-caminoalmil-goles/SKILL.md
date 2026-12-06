# Camino al Mil

Cristiano Ronaldo's goals, one by one, with sources: counter to 1000, rivals, dates. Spanish.

Hosted MCP server `https://caminoalmil.com/mcp`, listed in the official MCP registry as `com.caminoalmil/goles`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explorar la vitrina de trofeos** (`tools.goles_buscar_trofeos.get`): Inventario documentado de títulos, premios, formación, amistosos, goleadores, equipos ideales, reconocimientos y podios de Cristiano Ronaldo. Devuelve ediciones, equipos, notas, fuentes y criterio de inclusión.
- **Contador hacia los 1000 goles** (`tools.goles_contador.get`): Goles oficiales de Cristiano Ronaldo en su carrera, cuántos faltan para los 1000, fecha de corte, ritmo reciente, proyección y fuentes.
- **Buscar goles** (`tools.goles_buscar_goles.get`): Lista goles de Cristiano Ronaldo con filtros (rival, equipo, competición, año, fechas, jugada), en orden cronológico. Cada gol trae fecha, rival, competición, resultado y fuentes.
- **Contar goles por grupo** (`tools.goles_contar_goles.get`): Cuenta goles de Cristiano Ronaldo agrupados por equipo, rival, competición, torneo, año o jugada. Admite los mismos filtros que buscar_goles; por ejemplo, rivales más goleados en la Champions.
- **Gol por número** (`tools.goles_gol_numero.get`): El gol número N de la carrera de Cristiano Ronaldo (1 = el primero), con fecha, rival, competición y fuentes.
- **Goles en un día del calendario** (`tools.goles_goles_en_fecha.get`): Qué goles marcó Cristiano Ronaldo en un día y mes cualquiera, sumando todos los años (la app «El gol de tu cumpleaños»). Si ese día no marcó, dice el día con gol más cercano.
