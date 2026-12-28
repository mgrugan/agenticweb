# Contador CABA · Ciudad de Buenos Aires

Impuestos de la Ciudad de Buenos Aires: AGIP, riesgo fiscal, Sellos y agentes. Solo lectura.

Hosted MCP server `https://contadorcaba.com.ar/mcp`, listed in the official MCP registry as `ar.com.contadorcaba/ciudad-de-buenos-aires`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas de la Ciudad de Buenos Aires** (`tools.ciudad_de_buenos_air_temas_ciudad_de_buenos_aires.get`): Lista las páginas de contadorcaba.com.ar sobre impuestos de la Ciudad (Ingresos Brutos, riesgo fiscal, agentes de recaudación, Sellos), sociedades, sueldos y balances, con el resumen de cada una y su dirección. Para leer una completa, usá tema_ciudad_de_buenos_aires con su identificador.
- **Leer un tema de la Ciudad de Buenos Aires** (`tools.ciudad_de_buenos_air_tema_ciudad_de_buenos_aires.get`): Texto completo de una página de contadorcaba.com.ar: bajada, resumen, secciones, preguntas frecuentes y las fuentes oficiales consultadas (Código Fiscal de la Ciudad, resoluciones de AGIP y otras), con el enlace a cada una. No incluye montos, alícuotas ni fechas: esos datos se leen en la norma vigente.
