# AppInitDev Knowledge MCP

Consulta aplicaciones Android, Google Play, identidad, redes y conocimiento técnico de AppInitDev.

Hosted MCP server `https://appinitdev-mcp.dev-appinitdev.workers.dev/mcp`, listed in the official MCP registry as `com.appinitdev/knowledge`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar secciones del sitio** (`tools.knowledge_listar_secciones.get`): Listar áreas públicas y herramientas de AppInitDev.
- **Listar temas del indice** (`tools.knowledge_listar_temas.get`): Lista la clasificación automática y la cobertura de la búsqueda; las etiquetas son heurísticas, no revisiones editoriales.
- **Auditar cobertura documental** (`tools.knowledge_auditoria_conocimiento.get`): Resumen de la cobertura real y calidad de fuentes; no equivale a indexación en buscadores.
- **Consultar estado del indice** (`tools.knowledge_estado_indice.get`): Estadísticas y procedencia del índice generado, sin datos privados.
- **Consultar identidad de AppInitDev** (`tools.knowledge_obtener_identidad.get`): Identidad pública declarada de AppInitDev: desarrollador, sitio y perfil de Google Play; no conecta Play Console.
- **Consultar redes sociales** (`tools.knowledge_listar_redes_sociales.get`): Enlaces sociales y perfiles públicos declarados en el sitio de AppInitDev, sin afirmar verificación externa.
