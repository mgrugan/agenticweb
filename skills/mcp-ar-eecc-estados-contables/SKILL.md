# EECC · fichas técnicas

Fichas técnicas de estados contables argentinos según la RT 54 de la FACPCE. Solo lectura.

Hosted MCP server `https://eecc.ar/mcp`, listed in the official MCP registry as `ar.eecc/estados-contables`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Fichas técnicas de estados contables del sitio** (`tools.estados_contables_temas_estados_contables.get`): Índice de las fichas técnicas de eecc.ar: identificador, nombre, de qué trata cada una, norma aplicable y dirección. El texto entero de una ficha se pide con tema_estados_contables.
- **Leer una ficha técnica de estados contables** (`tools.estados_contables_tema_estados_contables.get`): Una ficha técnica de eecc.ar de punta a punta: norma aplicable, alcance, síntesis, secciones con sus definiciones y remisiones a párrafos de la norma, preguntas técnicas y el listado de normas consultadas con su enlace. Índices, importes y fechas de vigencia no figuran: hay que leerlos en esas normas.
