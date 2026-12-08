# Pure Global AI: Medical Device Market Access

Medical device registration requirements, timelines, registries, laws, news, classifier and costs.

Hosted MCP server `https://pureglobal.ai/api/mcp`, listed in the official MCP registry as `ai.pureglobal/market-access`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Is this device registered? (official registries)** (`media.market_access_search_registered_devices.search`): Is a product registered in a country, and who holds the registration? Searches Pure Global AI's copies of official medical-device registries in about 40 markets (for example US FDA 510(k), EU EUDAMED, China NMPA, Brazil ANVISA, Japan PMDA, Korea MFDS, India CDSCO) by product name, brand, manufacturer, generic device name or registration number. Returns up to 10 records with registration number, holder, class, status and dates as published, plus a link to the same search on pureglobal.ai.
- **Medical device laws and regulations** (`media.market_access_search_regulations.search`): What does the law actually say? Lists, searches and reads medical-device laws, regulations and official guidance that Pure Global AI keeps as readable text for 100+ countries. Use action=list with a jurisdiction (e.g. "brazil", "eu", "usa") to see the documents, action=search with a query to find passages, and action=read with a regulationId and anchor to read one passage. Each passage links to the exact highlighted text on pureglobal.ai and to the issuing authority's publication.
- **Recent official regulatory updates** (`media.market_access_get_regulatory_updates.get`): What changed recently for medical devices in a country? Returns the latest official announcements from medical-device regulators (about 80 countries and the EU) collected by Pure Global AI: title, publication date, regulator and the original link. Filter by country, keyword and start date.
