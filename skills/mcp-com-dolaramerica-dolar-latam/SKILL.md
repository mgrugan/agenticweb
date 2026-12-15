# Dólar América · LatAm FX & markets

Live USD rates for 16 LatAm countries + Argentina markets: country risk, bonds, MEP/CCL, CEDEARs.

Hosted MCP server `https://dolaramerica.com/mcp`, listed in the official MCP registry as `com.dolaramerica/dolar-latam`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Países disponibles** (`tools.dolar_latam_list_countries.get`): Lista los 16 países de América Latina con cotización disponible (código, nombre, moneda).
- **Índice Dólar Latam** (`tools.dolar_latam_get_indice.get`): Índice Dólar Latam: dólar oficial y paralelo, y brecha cambiaria por país.
- **Panel de mercados en vivo** (`tools.dolar_latam_get_panel.get`): Panel en vivo de un país: Argentina (dólares con brecha, riesgo país, bonos, panel líder, ADRs, CEDEARs) y Brasil, México, Chile y Colombia (dólar con 12 meses, índice de la bolsa, principales acciones y ADRs, tasas e inflación), más materias primas, bitcoin en moneda local, mercados globales y un titular del momento. Se actualiza cada 5 minutos en horario de mercado.
- **Riesgo país (Argentina)** (`tools.dolar_latam_get_riesgo_pais.get`): Riesgo país de Argentina (EMBI, puntos básicos): último valor oficial, variación, estimación en vivo con bonos en dólares mientras no sale el oficial y serie diaria de los últimos N días (máx. 730).
- **Bonos argentinos en dólares** (`tools.dolar_latam_get_bonos.get`): Bonos soberanos argentinos más operados (AL30, GD30, AL35, GD35, AE38, GD38, GD41, GD46): precio en dólares MEP cada 100 de valor nominal, precio en pesos y variación del día.
