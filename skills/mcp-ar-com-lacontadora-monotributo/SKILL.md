# La Contadora · monotributo

Monotributo en Argentina: recategorización, exclusión, factura C y paso a inscripto. Solo lectura.

Hosted MCP server `https://lacontadora.com.ar/mcp`, listed in the official MCP registry as `ar.com.lacontadora/monotributo`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas de monotributo del sitio** (`tools.monotributo_temas_de_monotributo.get`): Índice de los temas de monotributo de lacontadora.com.ar: identificador, nombre, la pregunta que responde cada uno y su dirección. El texto entero de un tema se pide con tema_de_monotributo.
- **Leer un tema de monotributo** (`tools.monotributo_tema_de_monotributo.get`): Un tema de lacontadora.com.ar de punta a punta: la pregunta, la respuesta corta, los bloques «cómo funciona», «qué mira ARCA» y «qué hacer si…», la lista de control, otras preguntas y el listado de normas oficiales con su enlace. Categorías, topes, importes, fechas y plazos no figuran: hay que leerlos en esas normas.
