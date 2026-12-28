# Open Data Pakistan

Open data published by Open Data Pakistan: search its datasets, see their details and download links, and read rows from its data tables.

- **Category:** government
- **Website:** https://opendata.com.pk
- **API:** https://opendata.com.pk/api/3/action
- **robots.txt:** 5 rules apply, crawl delay 10s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on Open Data Pakistan

`government.opendata_pk_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~501 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `rows` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_pk_data_datasets.search",
  "inputs": {
    "rows": 10
  }
}
```

### Get a dataset's details and download links on Open Data Pakistan

`government.opendata_pk_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~595 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"percentage-distribution-of-population-by-sex-in-urban-areas-punjab-pakistan-census-2017"` |

Example:

```json
{
  "action": "government.opendata_pk_data_dataset.get",
  "inputs": {
    "id": "percentage-distribution-of-population-by-sex-in-urban-areas-punjab-pakistan-census-2017"
  }
}
```

### Get rows from any data table on Open Data Pakistan

`government.opendata_pk_data_rows.search` · `GET /datastore_search` · passed 3/3 live tests, ~389 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource_id` | yes | string | `"800ebace-8009-4a1c-81bf-cea153d873a4"` |
| `q` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_pk_data_rows.search",
  "inputs": {
    "resource_id": "800ebace-8009-4a1c-81bf-cea153d873a4",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.com.pk.
Forms found: 1 (1 search).

