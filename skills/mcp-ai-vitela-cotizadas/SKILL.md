# Vitela: company accounts worldwide

Annual accounts in euros for 25,000+ listed and private companies, 100+ countries. Free, read-only.

Hosted MCP server `https://vitela.ai/mcp`, listed in the official MCP registry as `ai.vitela/cotizadas`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find companies · Buscar empresas** (`tools.cotizadas_buscar_empresas.get`): Find companies by name, brand or ticker (accents, case and legal form do not matter), or list those of a country, market or sector, largest first. Returns their identifier, country, market, years available and public page. Busca empresas por nombre, marca o ticker, o lista las de un país, mercado o sector.
- **Countries covered · Países disponibles** (`tools.cotizadas_paises.get`): Countries in the database (ISO code and name) with their number of companies and first and last fiscal year. Países con su número de empresas y ejercicios.
- **Line items and ratios · Partidas y ratios disponibles** (`tools.cotizadas_metricas_disponibles.get`): Line items and ratios available, with their definition, and the coverage of the database (companies, countries, years, update date). Partidas y ratios con su definición y la cobertura de la base.
- **Search** (`tools.cotizadas_search.search`): Search the annual accounts of 25,000+ companies worldwide by company name, brand, ticker, ISIN or LEI (a full question also works: «Inditex revenue 2025»). Returns id, title and citable URL; use fetch with the id to get the figures.
