# Princeton University Library Catalog

Search Princeton University Library's catalogue of books, journals, maps, scores and recordings, with authors, formats, dates and call numbers.

- **Category:** education
- **Website:** https://catalog.princeton.edu
- **API:** https://catalog.princeton.edu
- **robots.txt:** 30 rules apply, crawl delay 10s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the catalogue by keyword

`education.us_princeton_library_library.search` · `GET /catalog.json` · passed 3/3 live tests, ~1573 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"einstein relativity"` |
| `per_page` | no | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.us_princeton_library_library.search",
  "inputs": {
    "q": "einstein relativity",
    "per_page": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://catalog.princeton.edu.
Forms found: 4 (1 search).
OpenSearch: https://catalog.princeton.edu/catalog/opensearch.xml

