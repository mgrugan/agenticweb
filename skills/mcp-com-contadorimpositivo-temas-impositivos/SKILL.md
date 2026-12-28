# Contador Impositivo · Impuestos de Argentina

Impuestos de Argentina explicados con su norma oficial y vencimientos por CUIT. Solo lectura.

Hosted MCP server `https://contadorimpositivo.com/mcp`, listed in the official MCP registry as `com.contadorimpositivo/temas-impositivos`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas impositivos del sitio** (`tools.temas_impositivos_temas_impositivos.get`): Lista los temas impositivos que explica contadorimpositivo.com, con el resumen de cada uno y su dirección. Para leer un tema completo, usá tema_impositivo con su identificador.
- **Leer un tema impositivo** (`tools.temas_impositivos_tema_impositivo.get`): Texto completo de un tema de contadorimpositivo.com: resumen, secciones, preguntas frecuentes y las normas oficiales consultadas, con el enlace a cada una. No incluye montos, alícuotas ni fechas: para fechas, usá vencimientos_impositivos.
