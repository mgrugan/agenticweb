# Artemisia · Aguas SB

Orientación sobre agua de pozo, vertidos y reutilización, con lo publicado por Aguas SB.

Hosted MCP server `https://artemisia.comercial-asb-sl.workers.dev/mcp`, listed in the official MCP registry as `com.aguassb/artemisia`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Orientar un caso de agua** (`tools.artemisia_orientar_caso_agua.get`): Para un tipo de agua, cómo plantea Aguas SB el caso: qué decide el tratamiento, qué ofrece, qué datos conviene aportar y en qué página seguir (y qué herramienta de cálculo hay, si la hay). Determinista, sin IA. Solo consulta.
- **Documentos públicos por tema** (`tools.artemisia_obtener_conocimiento.get`): Devuelve los documentos públicos de Aguas SB sobre un tipo de agua: qué mide cada parámetro, qué decide el tratamiento, cómo trabaja la empresa y qué datos hacen falta. Determinista, sin modelo de lenguaje. Útil para responder preguntas generales sobre ese tipo de agua. Material público revisado. Solo consulta.
- **Procedimientos y trámites del agua** (`tools.artemisia_procedimiento.get`): Paso a paso de un trámite habitual en España: pedir una autorización de vertido (alcantarillado o cauce), pedir información pública sobre una depuradora, encargar una analítica de agua de consumo, o solicitar un estudio a Aguas SB. Con el marco legal y las competencias. Orientación general; no tramita.
- **Depuradoras urbanas cerca de un lugar de España** (`tools.artemisia_depuradoras_cerca.get`): Lista las depuradoras urbanas del Observatorio de Aguas SB (2.174 plantas de España, registro europeo Waterbase-UWWTD, dato declarado del año 2022) que están dentro de un radio alrededor de un lugar: un municipio, una depuradora (por nombre o por código) o unas coordenadas. Van ordenadas por distancia en línea recta, con código, nombre, municipio, kilómetros, capacidad y carga declaradas en habitantes equivalentes, caudal de referencia (carga declarada × 185 L por habitante equivalente y día: estimación, no caudal medido), tratamiento y las URL de la ficha, del mapa con la planta seleccionada 
