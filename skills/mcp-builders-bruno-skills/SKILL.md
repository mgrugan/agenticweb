# Bruno Builders Skills

Spanish work guides for architecture and engineering: electrical, plumbing, BIM, AutoCAD.

Hosted MCP server `https://mcp.bruno.builders/mcp`, listed in the official MCP registry as `builders.bruno/skills`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar skills** (`tools.skills_listar_skills.get`): Catálogo de las guías de trabajo para arquitectura e ingeniería: slug, nombre, cuándo sirve cada una, versión y fecha. Sirve para ver qué hay o elegir por especialidad; para una tarea concreta, buscar_skills devuelve menos texto. Solo resúmenes: el método está en obtener_skill.
- **Guía del Kit Copiloto AutoCAD** (`tools.skills_obtener_guia_kit_autocad.get`): Para cuando preguntan cómo conectar o instalar un agente de código con AutoCAD; las demás skills no la necesitan. Devuelve texto con la guía de instalación del Kit Copiloto AutoCAD v0.4-beta (probado con Claude Code; con Codex no está probado): requisitos, URL de descarga, sha256, tamaño y pasos. Solo lee: no descarga ni instala nada ni controla AutoCAD; los pasos los ejecuta el usuario o su agente por su cuenta. Parámetro opcional: el sistema del usuario, para indicar si el kit está probado en él.
- **Ruta recomendada para AutoCAD** (`tools.skills_recomendar_ruta_autocad.get`): Para elegir cómo trabajar con AutoCAD según el caso (sistema, tipo de AutoCAD, dónde corre el agente y qué se quiere lograr). Devuelve texto con una sola ruta (solo guías, kit en solo lectura, kit con modo dibujo, archivos DXF o sin ruta para dibujar) con requisitos, pasos, tiempos medidos y límites; si faltan datos, dice cuáles. La guía general del kit la entrega obtener_guia_kit_autocad. Solo lee: no instala, no descarga ni controla AutoCAD.
