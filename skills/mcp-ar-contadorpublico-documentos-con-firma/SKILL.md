# Contador Público · documentos con firma

Certificación de ingresos, manifestación de bienes, origen de fondos y legalización. Solo lectura.

Hosted MCP server `https://contadorpublico.ar/mcp`, listed in the official MCP registry as `ar.contadorpublico/documentos-con-firma`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Documentos con firma de contador público** (`tools.documentos_con_firma_documentos_con_firma_de_cont.get`): Índice de las fichas de contadorpublico.ar: identificador, nombre, qué es cada documento, quién lo firma y su dirección. El texto entero de una ficha se pide con documento_con_firma_de_contador.
- **Leer la ficha de un documento** (`tools.documentos_con_firma_documento_con_firma_de_conta.get`): Una ficha de contadorpublico.ar completa: los cuatro datos del documento (qué es, quién lo firma, qué lo respalda, dónde se presenta), las secciones, qué dice y qué no dice, las preguntas habituales y las normas oficiales con su enlace. Montos, umbrales y plazos no figuran: hay que leerlos en esas normas.
- **Qué documento pedirle al contador según el destino** (`tools.documentos_con_firma_que_documento_pedir.get`): Según quién recibe el documento (banco, alquiler, licitacion, organismo_publico, exterior), indica qué tipo de documento con firma de contador suele requerirse y qué fichas de contadorpublico.ar lo explican. Es orientación: el requisito lo define quien pide el documento.
