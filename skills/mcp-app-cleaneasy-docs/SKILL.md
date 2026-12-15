# CleanEasy Docs

Technical data for professional cleaning products sold in Italy: search, compare, find alternatives

Hosted MCP server `https://www.cleaneasy.app/docs/api/mcp`, listed in the official MCP registry as `app.cleaneasy/docs`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Elenco delle categorie** (`search.docs_elenco_categorie.get`): Le categorie e le sottocategorie dell'archivio con i loro identificativi e quanti prodotti contengono, più i tipi di certificazione: sono i valori da usare come filtri in cerca_prodotti.
- **Elenco dei produttori** (`search.docs_elenco_produttori.get`): I produttori presenti in archivio con il loro identificativo, i marchi e quanti prodotti hanno: l'identificativo è il valore da usare come filtro in cerca_prodotti.
