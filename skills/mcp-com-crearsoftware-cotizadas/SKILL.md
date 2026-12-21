# Spanish listed companies (cotizadas)

Annual accounts of Spanish listed companies: income, balance sheet, cash flow, ratios and rankings.

Hosted MCP server `https://crearsoftware.com/mcp`, listed in the official MCP registry as `com.crearsoftware/cotizadas`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar empresas** (`tools.cotizadas_buscar_empresas.get`): Busca emisores por nombre (sin distinguir acentos ni mayúsculas) y devuelve su identificador (LEI; si no lo hay, el del supervisor con su tipo, p. ej. CIK:… o CNPJ:…; ISIN en BME Growth y Scaleup), país, mercado, sector estimado y ejercicios disponibles. Sin texto, lista todas (hasta 500; filtra por país para acotar).
- **Países disponibles** (`tools.cotizadas_paises.get`): Lista los países de la base (código ISO y nombre) con su número de empresas y el primer y último ejercicio con informes.
- **Partidas y ratios disponibles** (`tools.cotizadas_metricas_disponibles.get`): Lista las partidas unificadas (con los conceptos de los que salen), los ratios calculados y la cobertura de la base (empresas, países, ejercicios, fuente, monedas y fecha de actualización).
