# Croatia Open Data Portal

Search Croatia's government open-data catalogue.

- **Category:** data
- **Website:** https://data.gov.hr/
- **API:** https://data.gov.hr
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search datasets

`data.hr_open_data_catalog.search` · `GET /ckan/api/3/action/package_search` · passed 3/3 live tests, ~290 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"proracun"` |
| `rows` | yes | integer | `3` |

Example:

```json
{
  "action": "data.hr_open_data_catalog.search",
  "inputs": {
    "q": "proracun",
    "rows": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://data.gov.hr.

