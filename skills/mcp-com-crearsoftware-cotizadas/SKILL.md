# Spanish listed companies (cotizadas)

Annual accounts of Spanish listed companies: income, balance sheet, cash flow, ratios and rankings.

Hosted MCP server `https://crearsoftware.com/mcp`, listed in the official MCP registry as `com.crearsoftware/cotizadas`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar empresas** (`tools.cotizadas_buscar_empresas.get`): Busca emisores por nombre (sin distinguir acentos ni mayúsculas) y devuelve su identificador (LEI; ISIN en BME Growth y Scaleup), mercado, sector estimado y ejercicios disponibles. Sin texto, lista todas.
- **Partidas y ratios disponibles** (`tools.cotizadas_metricas_disponibles.get`): Lista las partidas unificadas (con los conceptos NIIF de los que salen), los ratios calculados y la cobertura de la base (empresas, ejercicios, fuente y fecha de actualización).
