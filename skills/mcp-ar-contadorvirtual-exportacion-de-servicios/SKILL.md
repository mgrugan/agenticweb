# Contador Virtual · exportación de servicios

Exportar servicios desde Argentina: factura E, cobro del exterior, Ingresos Brutos. Solo lectura.

Hosted MCP server `https://contadorvirtual.ar/mcp`, listed in the official MCP registry as `ar.contadorvirtual/exportacion-de-servicios`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas de exportación de servicios del sitio** (`tools.exportacion_de_servi_temas_exportacion_de_servici.get`): Índice de los temas de contadorvirtual.ar sobre exportación de servicios desde Argentina: identificador, nombre, de qué trata cada uno y su dirección. El texto entero se pide con tema_exportacion_de_servicios.
- **Leer un tema de exportación de servicios** (`tools.exportacion_de_servi_tema_exportacion_de_servicio.get`): Un tema de contadorvirtual.ar completo: bajada, puntos clave, la secuencia de pasos (qué se hace, dónde y qué datos se cargan), la explicación de cada paso con su norma, los errores frecuentes, las preguntas y el listado de fuentes oficiales con su enlace. Montos, topes, alícuotas y plazos no figuran: hay que leerlos en esas fuentes.
