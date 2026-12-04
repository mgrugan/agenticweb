# DBpedia Lookup

Find the encyclopedia entry for a company, organisation, person or place by name, with its type, categories and a short description. Good for resolving a company name before deeper research.

- **Category:** data
- **Website:** https://www.dbpedia.org/resources/lookup/
- **API:** https://lookup.dbpedia.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find entities matching a name

`data.dbpedia_lookup_search.search` · `GET /api/search` · passed 3/3 live tests, ~201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"Accenture"` |
| `format` | yes | string | `"JSON"` |
| `maxResults` | no | integer | `3` |

Example:

```json
{
  "action": "data.dbpedia_lookup_search.search",
  "inputs": {
    "query": "Accenture",
    "format": "JSON",
    "maxResults": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://www.dbpedia.org.
Forms found: 6 (3 search).

