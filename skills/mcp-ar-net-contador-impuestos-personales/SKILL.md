# Contador · impuestos personales

Ganancias, Bienes Personales, autónomos, alquileres y venta de inmuebles en Argentina. Solo lectura.

Hosted MCP server `https://contador.net.ar/mcp`, listed in the official MCP registry as `ar.net.contador/impuestos-personales`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas de impuestos personales del sitio** (`tools.impuestos_personales_temas_impuestos_personales.get`): Índice de los temas de impuestos personales de contador.net.ar: identificador, nombre, de qué trata cada uno y su dirección. El texto entero de un tema se pide con tema_impuestos_personales.
- **Leer un tema de impuestos personales** (`tools.impuestos_personales_tema_impuestos_personales.get`): Un tema de contador.net.ar de punta a punta: bajada, las tres preguntas iniciales con su respuesta corta, secciones, otras preguntas y el listado de normas oficiales con su enlace. Importes, topes, alícuotas, plazos y fechas no figuran: hay que leerlos en esas normas.
