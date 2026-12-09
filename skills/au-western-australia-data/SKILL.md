# Western Australia Data Catalogue

Search Western Australian government datasets.

- **Category:** data
- **Website:** https://catalogue.data.wa.gov.au/
- **API:** https://catalogue.data.wa.gov.au
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search datasets

`data.au_western_australia_catalog.search` · `GET /api/3/action/package_search` · passed 3/3 live tests, ~449 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"housing"` |
| `rows` | yes | integer | `3` |

Example:

```json
{
  "action": "data.au_western_australia_catalog.search",
  "inputs": {
    "q": "housing",
    "rows": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://catalogue.data.wa.gov.au.

