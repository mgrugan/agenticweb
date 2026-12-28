# Sociedades · SRL, SA y SAS

Sociedades en Argentina: SRL, SA o SAS, constitución, libros, autoridades, disolución. Solo lectura.

Hosted MCP server `https://sociedades.net.ar/mcp`, listed in the official MCP registry as `ar.net.sociedades/tipos-societarios`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas societarios del sitio** (`tools.tipos_societarios_temas_de_sociedades.get`): Índice de los temas de sociedades.net.ar: identificador, nombre, de qué trata cada uno y su dirección. El texto entero de un tema se pide con tema_de_sociedades.
- **Leer un tema societario** (`tools.tipos_societarios_tema_de_sociedades.get`): Un tema de sociedades.net.ar completo: bajada, puntos esenciales, secciones (tablas comparativas SRL / SA / SAS y bloques con su artículo), preguntas frecuentes y normas oficiales con su enlace. No trae montos de capital, aranceles ni plazos de inscripción: hay que leerlos en esas normas.
- **Comparar SRL, SA y SAS** (`tools.tipos_societarios_comparar_tipos_societarios.get`): Comparación de la SRL, la SA y la SAS de Argentina: cantidad mínima y máxima de socios, órgano de administración, fiscalización, transmisión de la participación y demás aspectos de la tabla del sitio, cada dato con el artículo de la Ley 19.550 o de la Ley 27.349 que lo respalda. Si se indica la cantidad de socios o que se quiere un solo socio, agrega qué tipos lo admiten. No trae montos de capital.
