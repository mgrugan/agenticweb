# Balances · cierre de ejercicio

Cierre de balance de una PyME argentina: pasos, inventario y aprobación por socios. Solo lectura.

Hosted MCP server `https://balances.ar/mcp`, listed in the official MCP registry as `ar.balances/cierre-de-balance`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas del sitio sobre el cierre de balance** (`tools.cierre_de_balance_temas_cierre_de_balance.get`): Índice de los temas de balances.ar sobre el cierre de balance de una PyME: identificador, nombre, de qué trata cada uno y su dirección. El texto entero de un tema se pide con tema_cierre_de_balance.
- **Leer un tema del cierre de balance** (`tools.cierre_de_balance_tema_cierre_de_balance.get`): Un tema de balances.ar completo: bajada, lo esencial, secciones ordenadas por etapa (antes del cierre, al cierre, después), preguntas frecuentes y normas oficiales con su enlace. Indica qué parte es criterio profesional y qué parte surge de la ley.
- **Pasos societarios del cierre por tipo de sociedad** (`tools.cierre_de_balance_pasos_del_cierre.get`): Pasos societarios del cierre de ejercicio para un tipo societario argentino (SRL, SA, SAS o unipersonal), en orden: estados contables, copias a disposición, convocatoria, quórum y mayorías, destino del resultado y acta. Cada paso trae el artículo de la Ley 19.550, del Código Civil y Comercial o de la Ley 27.349 y el enlace al texto actualizado. No incluye presentaciones ante registros u organismos.
