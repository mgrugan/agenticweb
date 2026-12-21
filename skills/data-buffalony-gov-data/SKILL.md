# data.buffalony.gov

Open data published by data.buffalony.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.buffalony.gov
- **API:** https://data.buffalony.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on data.buffalony.gov

`government.data_buffalony_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~88 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.buffalony.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_buffalony_data_datasets.search",
  "inputs": {
    "domains": "data.buffalony.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.buffalony.gov

`government.data_buffalony_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~288 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"2hu2-7cik"` |

Example:

```json
{
  "action": "government.data_buffalony_data_rows.get",
  "inputs": {
    "dataset_id": "2hu2-7cik"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.buffalony.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.buffalony.gov/opensearch.xml

## Not used

- `/resource/2hu2-7cik.json`: failed live test: timeout

