# data.gov.au

Open data published by data.gov.au: search its datasets, see their details and download links.

- **Category:** government
- **Website:** https://data.gov.au
- **API:** https://data.gov.au/data/api/3/action
- **robots.txt:** 66 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on data.gov.au

`government.data_au_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~98 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `rows` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_au_data_datasets.search",
  "inputs": {
    "rows": 10
  }
}
```

### Get a dataset's details and download links on data.gov.au

`government.data_au_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~99 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"walgett-1-250-000-gis-dataset"` |

Example:

```json
{
  "action": "government.data_au_data_dataset.get",
  "inputs": {
    "id": "walgett-1-250-000-gis-dataset"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.gov.au.
Forms found: 2 (1 search).

