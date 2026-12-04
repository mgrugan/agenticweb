# dati.gov.it

Open data published by dati.gov.it: search its datasets, see their details and download links.

- **Category:** government
- **Website:** https://www.dati.gov.it
- **API:** https://www.dati.gov.it/opendata/api/3/action
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on dati.gov.it

`government.dati_it_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~325 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `rows` | no | integer | `10` |

Example:

```json
{
  "action": "government.dati_it_data_datasets.search",
  "inputs": {
    "rows": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://www.dati.gov.it.

## Not used

- `/package_show`: failed live test: HTTP 403

