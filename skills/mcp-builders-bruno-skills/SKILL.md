# Bruno Builders Skills

Free Spanish skills for architecture and engineering: electrical, plumbing, HVAC, BIM, drawings.

Hosted MCP server `https://mcp.bruno.builders/mcp`, listed in the official MCP registry as `builders.bruno/skills`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar skills** (`tools.skills_listar_skills.get`): Lista las skills gratis de Bruno Builders: slug, nombre, una línea, versión y fecha de actualización. Filtros opcionales por especialidad (p. ej. eléctrico, hidrosanitario, ductos, BIM) o por tipo: 'profesion' (el rol completo) o 'tarea' (un trabajo acotado).
- **Guía del Kit Copiloto AutoCAD** (`tools.skills_obtener_guia_kit_autocad.get`): Devuelve texto con la guía de instalación del Kit Copiloto AutoCAD v0.3.1-beta (gratuito): requisitos, URL de descarga, sha256, tamaño y pasos. Solo lee: no descarga ni instala nada ni controla AutoCAD; los pasos los ejecuta el usuario o su agente por su cuenta. Parámetro opcional: el sistema del usuario, para indicar si el kit está probado en él.
