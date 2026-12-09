# data.sa.gov.au

Open data published by data.sa.gov.au: search its datasets, see their details and download links, and read rows from its data tables.

- **Category:** government
- **Website:** https://data.sa.gov.au
- **API:** https://data.sa.gov.au/data/api/3/action
- **robots.txt:** 57 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on data.sa.gov.au

`government.data_sa_au_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~414 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `rows` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_sa_au_data_datasets.search",
  "inputs": {
    "rows": 10
  }
}
```

### Get a dataset's details and download links on data.sa.gov.au

`government.data_sa_au_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~312 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"south-australian-country-fire-service-current-incidents-rss-feed"` |

Example:

```json
{
  "action": "government.data_sa_au_data_dataset.get",
  "inputs": {
    "id": "south-australian-country-fire-service-current-incidents-rss-feed"
  }
}
```

### Get rows from any data table on data.sa.gov.au

`government.data_sa_au_data_rows.search` · `GET /datastore_search` · passed 3/3 live tests, ~459 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource_id` | yes | string | `"62602309-d2ef-4816-b3d9-22976b3563e6"` |
| `q` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_sa_au_data_rows.search",
  "inputs": {
    "resource_id": "62602309-d2ef-4816-b3d9-22976b3563e6",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.sa.gov.au.
Forms found: 1 (1 search).

