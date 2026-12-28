# Mi Contadora · trámites de la casa

Trámites impositivos de una persona y su familia en Argentina, en preguntas y respuestas.

Hosted MCP server `https://micontadora.ar/mcp`, listed in the official MCP registry as `ar.micontadora/tramites-de-la-casa`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Trámites de la casa que explica el sitio** (`tools.tramites_de_la_casa_tramites_de_la_casa.get`): Índice de los trámites de micontadora.ar: identificador, nombre, de qué trata cada uno, las preguntas que responde y su dirección. El texto entero de un trámite se pide con tramite_de_la_casa.
- **Leer un trámite de la casa** (`tools.tramites_de_la_casa_tramite_de_la_casa.get`): Un trámite de micontadora.ar de punta a punta: bajada, lo esencial, cada pregunta con su respuesta y las normas en que se apoya, la documentación para tener a mano, las dudas cortas y el listado de normas oficiales con su enlace. Importes, topes, alícuotas y plazos no figuran: hay que leerlos en esas normas.
