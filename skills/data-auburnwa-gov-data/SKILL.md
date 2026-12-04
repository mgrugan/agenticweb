# data.auburnwa.gov

Open data published by data.auburnwa.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.auburnwa.gov
- **API:** https://data.auburnwa.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Auburn Spending

`government.data_auburnwa_data_top1.get` · `GET /resource/5d6n-nfb7.json` · passed 3/3 live tests, ~731 ms

Example:

```json
{
  "action": "government.data_auburnwa_data_top1.get",
  "inputs": {}
}
```

### Auburn Operating Budget

`government.data_auburnwa_data_top2.get` · `GET /resource/224q-xbg8.json` · passed 3/3 live tests, ~587 ms

Example:

```json
{
  "action": "government.data_auburnwa_data_top2.get",
  "inputs": {}
}
```

### US Census Racial Breakdown Dataset

`government.data_auburnwa_data_top3.get` · `GET /resource/yat8-mfng.json` · passed 3/3 live tests, ~1110 ms

Example:

```json
{
  "action": "government.data_auburnwa_data_top3.get",
  "inputs": {}
}
```

### Permits

`government.data_auburnwa_data_top4.get` · `GET /resource/fted-8bve.json` · passed 3/3 live tests, ~370 ms

All permits within the City of Auburn.

Example:

```json
{
  "action": "government.data_auburnwa_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.auburnwa.gov

`government.data_auburnwa_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~717 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.auburnwa.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_auburnwa_data_datasets.search",
  "inputs": {
    "domains": "data.auburnwa.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.auburnwa.gov

`government.data_auburnwa_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~506 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"5d6n-nfb7"` |

Example:

```json
{
  "action": "government.data_auburnwa_data_rows.get",
  "inputs": {
    "dataset_id": "5d6n-nfb7"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.auburnwa.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.auburnwa.gov/opensearch.xml

