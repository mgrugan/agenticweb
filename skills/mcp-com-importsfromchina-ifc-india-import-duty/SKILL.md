# IFC India Import Duty & Landed Cost

India import duty (BCD, SWS, AIDC, IGST) by HS code and China-to-India landed cost estimates.

Hosted MCP server `https://importsfromchina.com/mcp`, listed in the official MCP registry as `com.importsfromchina/ifc-india-import-duty`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find the HS code for a product** (`developer.ifc_india_import_dut_search_hs_code.search`): Searches IFC's Indian import duty database by product words (e.g. "bluetooth speaker", "office chair") or by the first digits of an HS code, and returns up to 10 matching 8-digit codes with descriptions.
- **IFC exchange rates** (`developer.ifc_india_import_dut_get_exchange_rates.get`): Returns the exchange rates IFC uses for landed-cost estimates (INR per unit of USD, CNY and INR).
- **Get a confirmed quote from IFC** (`developer.ifc_india_import_dut_contact_ifc.get`): Returns how to contact IFC - Imports From China (WhatsApp, calculator, website) for a confirmed China to India shipping and customs clearance quote.
