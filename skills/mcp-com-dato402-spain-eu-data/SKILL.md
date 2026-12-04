# dato402 - Spain & EU data

Spanish & EU official data: company registry, public tenders, grants, cadastre, CPI, VAT/IBAN checks

Hosted MCP server `https://dato402.com/mcp`, listed in the official MCP registry as `com.dato402/spain-eu-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Newly incorporated Spanish companies from the official busin** (`data.spain_eu_data_spain_new_companies.get`): Newly incorporated Spanish companies from the official business register (BORME), filterable by province, dates and business activity keywords. Capital, address and corporate purpose. Sales leads. ES: Empresas españolas recién constituidas según el BORME, filtrables por provincia, fechas y palabras del objeto social (p. ej. software, restaurante). Incluye capital, domicilio y objeto social. Hasta 200 resultados. Premium data: free via MCP up to 20 calls/day; unlimited via the x402 pay-per-call endpoint https://dato402.com/api/es/borme/constituciones ($0.02 USDC). Official Spanish/EU open data.
- **Currency conversion with official European Central Bank ** (`data.spain_eu_data_ecb_currency_convert.get`): Currency conversion with official European Central Bank (ECB) euro reference exchange rates for about 30 currencies. ES: Convierte importes entre el euro y unas 30 monedas con los tipos de referencia oficiales del Banco Central Europeo del último día hábil. Free tool (no API key, no payment). Official Spanish/EU open data.
- **Public holidays for any country and year, national and regio** (`data.spain_eu_data_public_holidays.get`): Public holidays for any country and year, national and regional, filterable by region ISO code (e.g. ES-MD for Madrid). ES: Festivos oficiales de cualquier país (España, Portugal, Francia, Italia, Alemania y más de 100) para un año, con ámbito nacional o regional; filtrable por comunidad autónoma o región (código ISO 3166-2, p. ej. ES-MD). Free tool (no API key, no payment). Official Spanish/EU open data.
