# Princeton University Library Finding Aids

Search Princeton's archival collections and personal papers (for example Woodrow Wilson, F. Scott Fitzgerald, Toni Morrison) to find primary sources.

- **Category:** education
- **Website:** https://findingaids.princeton.edu
- **API:** https://findingaids.princeton.edu
- **robots.txt:** 15 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the catalogue by keyword

`education.us_princeton_finding_library.search` · `GET /catalog.json` · passed 3/3 live tests, ~1575 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"wilson"` |
| `per_page` | no | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.us_princeton_finding_library.search",
  "inputs": {
    "q": "wilson",
    "per_page": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://findingaids.princeton.edu.
Forms found: 6 (6 search).
OpenSearch: https://findingaids.princeton.edu/catalog/opensearch.xml

