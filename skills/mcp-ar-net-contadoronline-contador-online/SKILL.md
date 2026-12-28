# Contador Online · trabajar sin papeles

Factura electrónica, Mis Comprobantes, firma digital y domicilio fiscal electrónico. Solo lectura.

Hosted MCP server `https://contadoronline.net.ar/mcp`, listed in the official MCP registry as `ar.net.contadoronline/contador-online`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas del sitio** (`tools.contador_online_temas_contador_online.get`): Índice de los temas de contadoronline.net.ar: identificador, nombre, de qué trata cada uno y su dirección. El texto entero de un tema se pide con tema_contador_online.
- **Leer un tema** (`tools.contador_online_tema_contador_online.get`): Un tema de contadoronline.net.ar completo: bajada, resumen, secciones, preguntas con su respuesta y el listado de normas y fuentes oficiales con su enlace. Montos, topes, alícuotas y plazos no figuran: hay que leerlos en esas normas.
- **Letra del comprobante según emisor y receptor** (`tools.contador_online_tipo_de_comprobante.get`): Dice qué letra de comprobante (A, B, C o E) corresponde en Argentina según la condición frente al IVA de quien emite y de quien recibe, con el artículo de la Resolución General 1415 que lo establece. Cubre sólo las combinaciones verificadas en el texto oficial; para cualquier otra responde que no está cubierta. No contempla tiques ni regímenes especiales de emisión.
