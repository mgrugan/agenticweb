# Airport Transfer Connect

Private airport transfers & chauffeurs in Europe (Paris, Bucharest): live fixed prices and booking.

Hosted MCP server `https://www.airporttransferconnect.com/mcp`, listed in the official MCP registry as `com.airporttransferconnect/transfers`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find ATC destinations and service information** (`travel.transfers_get_service_info.get`): Use this when a traveller asks which European airports or destinations ATC serves, vehicle and luggage options, ski/family/group transfers, child seats, waiting, cancellation, meet and greet or payment. Works before a travel date is known. Reads current published ATC pages and airport coverage with source links. Use concise English keywords, translating the traveller question if needed. Not live prices, guaranteed availability, public transport tickets or driver jobs; never submit a booking through this read-only tool.
