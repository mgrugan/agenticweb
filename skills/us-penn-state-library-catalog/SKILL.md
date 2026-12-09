# Penn State University Libraries Catalog

Search the Penn State University Libraries catalogue of books, journals, media and maps, with authors, formats, dates and availability links.

- **Category:** education
- **Website:** https://catalog.libraries.psu.edu
- **API:** https://catalog.libraries.psu.edu
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the catalogue by keyword

`education.us_penn_state_librar_library.search` · `GET /catalog.json` · passed 3/3 live tests, ~600 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"franklin autobiography"` |
| `per_page` | no | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.us_penn_state_librar_library.search",
  "inputs": {
    "q": "franklin autobiography",
    "per_page": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://catalog.libraries.psu.edu.
Forms found: 1 (1 search).
OpenSearch: https://catalog.libraries.psu.edu/catalog/opensearch.xml

