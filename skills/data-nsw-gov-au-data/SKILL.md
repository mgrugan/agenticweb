# data.nsw.gov.au

Open data published by data.nsw.gov.au: search its datasets, see their details and download links, and read rows from its data tables.

- **Category:** government
- **Website:** https://data.nsw.gov.au
- **API:** https://data.nsw.gov.au/data/api/3/action
- **robots.txt:** 58 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on data.nsw.gov.au

`government.data_nsw_au_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~489 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `rows` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_nsw_au_data_datasets.search",
  "inputs": {
    "rows": 10
  }
}
```

### Get a dataset's details and download links on data.nsw.gov.au

`government.data_nsw_au_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~343 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"realtime-data-rivers-streams-dams-and-bores"` |

Example:

```json
{
  "action": "government.data_nsw_au_data_dataset.get",
  "inputs": {
    "id": "realtime-data-rivers-streams-dams-and-bores"
  }
}
```

### Get rows from any data table on data.nsw.gov.au

`government.data_nsw_au_data_rows.search` · `GET /datastore_search` · passed 3/3 live tests, ~1836 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource_id` | yes | string | `"2a7128ae-02fa-40f7-b9de-a75479ebc9e4"` |
| `q` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_nsw_au_data_rows.search",
  "inputs": {
    "resource_id": "2a7128ae-02fa-40f7-b9de-a75479ebc9e4",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.nsw.gov.au.
Forms found: 2 (0 search).

