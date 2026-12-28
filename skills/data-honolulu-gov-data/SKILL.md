# data.honolulu.gov

Open data published by data.honolulu.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.honolulu.gov
- **API:** https://data.honolulu.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Traffic Incidents

`government.data_honolulu_data_top1.get` · `GET /resource/ykb6-n5th.json` · passed 3/3 live tests, ~1298 ms

Traffic Incidents in the last 24 hours updated every 5 minutes.

Example:

```json
{
  "action": "government.data_honolulu_data_top1.get",
  "inputs": {}
}
```

### HPD Crime Incidents

`government.data_honolulu_data_top3.get` · `GET /resource/vg88-5rn5.json` · passed 3/3 live tests, ~325 ms

Crime incidents based on calls for service.

Example:

```json
{
  "action": "government.data_honolulu_data_top3.get",
  "inputs": {}
}
```

### HNL 311 Reports

`government.data_honolulu_data_top4.get` · `GET /resource/jdy7-ftwe.json` · passed 3/3 live tests, ~664 ms

Community service requests submitted through HNL 311 in the past 30 days. Updated daily to show the latest activity across the island.

Example:

```json
{
  "action": "government.data_honolulu_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.honolulu.gov

`government.data_honolulu_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.honolulu.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_honolulu_data_datasets.search",
  "inputs": {
    "domains": "data.honolulu.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.honolulu.gov

`government.data_honolulu_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~2482 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"ykb6-n5th"` |

Example:

```json
{
  "action": "government.data_honolulu_data_rows.get",
  "inputs": {
    "dataset_id": "ykb6-n5th"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.honolulu.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.honolulu.gov/opensearch.xml

## Not used

- `/resource/4vab-c87q.json`: failed live test: response exceeds 1000000 bytes

