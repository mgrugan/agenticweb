# UniProt Protein Database

Look up proteins such as insulin or haemoglobin: names, the organism they come from and their function, for advanced biology teaching.

- **Category:** science
- **Website:** https://www.uniprot.org/help/api_queries
- **API:** https://rest.uniprot.org
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search proteins by name

`science.uniprot_proteins_biology.search` · `GET /uniprotkb/search` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"insulin"` |
| `size` | yes | integer | `2` |
| `fields` | yes | string | `"accession,protein_name,organism_name"` |

Example:

```json
{
  "action": "science.uniprot_proteins_biology.search",
  "inputs": {
    "query": "insulin",
    "size": 2,
    "fields": "accession,protein_name,organism_name"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.uniprot.org.
OpenSearch: https://www.uniprot.org/opensearch.xml

