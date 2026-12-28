# Perizia Phrasebook: Italian Court Appraisal Terms

Italian court appraisal (perizia) terms, a page-cited text scanner, and auction price decay. No key.

Hosted MCP server `https://perizia.feraldaemon.com/mcp`, listed in the official MCP registry as `com.feraldaemon/italian-perizia-phrasebook`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the perizia phrasebook** (`shopping.italian_perizia_phra_perizia_terms.get`): Search the 27 recurring formulas of Italian court appraisals (perizie di stima): occupancy (libero, occupato dal debitore, occupato da terzi, locazione opponibile, comodato, casa familiare), rights and shares (nuda proprieta, quota indivisa, provenienza), building compliance (difformita edilizie, sanabile/non sanabile, condono, demolizione, agibilita, titoli edilizi), cadastral data and surfaces, encumbrances (usi civici, formalita a carico, servitu, vincolo culturale, edilizia convenzionata), costs and value (spese condominiali, valore di stima, quotazioni OMI) and condition (impianti/APE/ami
- **Where to get whole perizie as records** (`shopping.italian_perizia_phra_perizia_data_sources.get`): Where to get perizie as structured records instead of reading each PDF: the official portals (free: Portale delle Vendite Pubbliche, FallcoAste, tribunal sites) and a paid Apify actor by the publisher of this server that downloads each perizia PDF, runs Italian OCR on scans, and returns JSON with cadastral IDs, appraisal value, occupancy, building violations, sanatoria cost, condo arrears and a page number and verbatim quote for each finding. Gives the actor input for a court or region and a keyword, the cost, and the limits.
