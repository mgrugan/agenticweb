# Crossref

Look up scholarly articles and books by title or author and get their DOI and publication details.

- **Category:** books
- **Website:** https://www.crossref.org/documentation/retrieve-metadata/rest-api/
- **API:** https://api.crossref.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find an article or book by its citation

`books.crossref_works_works.list` · `GET /works` · passed 3/3 live tests, ~1696 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query.bibliographic` | yes | string | `"attention is all you need"` |
| `rows` | no | integer | `2` |
| `select` | no | string |  |

Example:

```json
{
  "action": "books.crossref_works_works.list",
  "inputs": {
    "query.bibliographic": "attention is all you need",
    "rows": 2
  }
}
```

## Site map

Crawled 3 page(s) on https://www.crossref.org.
Forms found: 1 (1 search).
Publishes llms.txt.

