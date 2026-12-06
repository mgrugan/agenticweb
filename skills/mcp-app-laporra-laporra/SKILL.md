# La Porra

Porras deportivas entre amigos: calcula botes y puntos, consulta tus porras y envía pronósticos.

Hosted MCP server `https://api.laporra.app/mcp`, listed in the official MCP registry as `app.laporra/laporra`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calcular el bote de una porra** (`tools.laporra_calcular_bote_porra.get`): Calcula cuánto dinero acumula una porra con bote (los últimos de cada jornada ponen) y cómo se reparte entre los primeros. Responde a preguntas como cuánto se juntará o cuánto le toca a cada puesto en una porra entre amigos.
- **Explicar un término de porras** (`tools.laporra_explicar_termino_porra.get`): Explica un término del vocabulario de las porras deportivas (porra, quiniela, prode, polla, resultado exacto, lock mode...) con la definición del glosario de La Porra. Incluye equivalencias entre países.
- **Listar reglas de una competición** (`tools.laporra_listar_reglas_competicion.get`): Lista las reglas de una porra para una competición (LaLiga, Champions, F1, NBA, Mundial): jornadas, puntuación por defecto, sistemas de puntos y modos de cierre. Responde a cómo se juega o puntúa una porra de esa competición.
- **Listar porras oficiales destacadas** (`tools.laporra_listar_porras_destacadas.get`): Lista las porras oficiales públicas de La Porra en las que se puede participar gratis (nombre, competición, estado, participantes y enlace). Puede filtrarse por estado. Corresponde a peticiones como «¿hay alguna porra o quiniela abierta a la que apuntarme?».
