# INGcome — Sociedades de Mendoza

Sociedades de Mendoza (Argentina) del Boletín Oficial: socios, autoridades, actos y estadísticas.

Hosted MCP server `https://ingcome.com.ar/mcp`, listed in the official MCP registry as `ar.com.ingcome/sociedades-mendoza`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Constituciones recientes** (`tools.sociedades_mendoza_constituciones_recientes.get`): Sociedades cuya constitución se publicó en el Boletín Oficial en los últimos días (hasta 30). Devuelve el total y el resumen por tipo y departamento de toda la ventana, y la lista de a 25 por página con un extracto del objeto social. Filtros: departamento, tipo, texto (en nombre u objeto social, p. ej. 'software') y rubro.
- **Estadísticas de constituciones** (`tools.sociedades_mendoza_estadisticas_constituciones.get`): Cuenta las sociedades constituidas en Mendoza desde 2017, con cualquier combinación de filtros (año o rango de años, mes, departamento, tipo societario, rubro) y opcionalmente agrupadas por año, mes, departamento, tipo o rubro. Ej.: S.A.S. en Godoy Cruz en 2025 → anio=2025, departamento='Godoy Cruz', tipo='SAS'. Mismas cifras que los anuarios del sitio.
