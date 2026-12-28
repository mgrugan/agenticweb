# Mi Contador · fichas por rubro

Contador por rubro en Argentina: comercios, gastronomía, construcción, transporte y tiendas online.

Hosted MCP server `https://micontador.net.ar/mcp`, listed in the official MCP registry as `ar.net.micontador/contador-por-rubro`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rubros con ficha en el sitio** (`tools.contador_por_rubro_rubros_de_empresa.get`): Índice de las fichas de rubro de micontador.net.ar: identificador, nombre del rubro, de qué trata y su dirección. La ficha entera de un rubro se pide con rubro_de_empresa.
- **Leer la ficha de un rubro** (`tools.contador_por_rubro_rubro_de_empresa.get`): La ficha de un rubro de micontador.net.ar completa: presentación, puntos clave, lo propio de la actividad, las secciones agrupadas por momento (al abrir, cada mes, una vez al año), preguntas frecuentes y las normas oficiales con su enlace. Importes, alícuotas y plazos no figuran: hay que leerlos en esas normas.
