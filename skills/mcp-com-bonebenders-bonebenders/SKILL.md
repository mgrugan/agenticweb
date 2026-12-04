# Bonebenders

Dentistry knowledge base: implantology, periodontology, oral surgery. Verbatim text, with sources.

Hosted MCP server `https://bonebenders.com/mcp`, listed in the official MCP registry as `com.bonebenders/bonebenders`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cerca nel corpus Bonebenders** (`tools.bonebenders_bonebenders_search.search`): Cerca tra articoli del blog (IT/EN), voci di glossario, schede farmaci, casi clinici, Q&A e pagine fisse (chi sono, contatti, pagine cliniche) di bonebenders.com. Restituisce titolo, URL, data, revisione clinica e il passaggio più pertinente di ogni risultato. Usa parole chiave cliniche in italiano o inglese (es. "split crest", "peri-implantite", "bifosfonati impianti"). Search the clinical corpus written by Dr. Ernesto Bruschi; results are quotes with their source URL.
- **Glossario Bonebenders** (`tools.bonebenders_bonebenders_glossary.get`): Cerca un termine nel glossario odontoiatrico di bonebenders.com (246 voci: parodontologia, implantologia, chirurgia orale, anatomia, biomateriali, diagnostica). Riconosce sinonimi e termine inglese. Restituisce definizione, URL, termini correlati e articoli di approfondimento. Look up a dental term (Italian or English) in the Bonebenders glossary.
