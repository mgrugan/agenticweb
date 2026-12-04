# data.gov.au

Open data published by data.gov.au: search its datasets, see their details and download links.

- **Category:** government
- **Website:** https://data.gov.au
- **API:** https://data.gov.au/data/api/3/action
- **robots.txt:** blocks automated agents
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on data.gov.au

`government.data_au_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~290 ms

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

`government.data_au_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~239 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"long-term-underwater-acoustic-recordings-2013-2021"` |

Example:

```json
{
  "action": "government.data_au_data_dataset.get",
  "inputs": {
    "id": "long-term-underwater-acoustic-recordings-2013-2021"
  }
}
```

## Site map

Crawled 0 page(s) on https://data.gov.au.

