# Digital PUL (Princeton digitised collections)

Search Princeton University Library's digitised manuscripts, maps, photographs and rare books that are free to view online.

- **Category:** education
- **Website:** https://dpul.princeton.edu
- **API:** https://dpul.princeton.edu
- **robots.txt:** 1 rules apply, crawl delay 10s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the catalogue by keyword

`education.us_princeton_digital_library.search` · `GET /catalog.json` · passed 3/3 live tests, ~464 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"map"` |
| `per_page` | no | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.us_princeton_digital_library.search",
  "inputs": {
    "q": "map",
    "per_page": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://dpul.princeton.edu.
Forms found: 3 (3 search).
OpenSearch: https://dpul.princeton.edu/catalog/opensearch.xml, https://dpul.princeton.edu/exhibits_documentation/catalog/opensearch.xml, https://dpul.princeton.edu/japanese2026/catalog/opensearch.xml

