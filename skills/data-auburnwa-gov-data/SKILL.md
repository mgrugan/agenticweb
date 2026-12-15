# data.auburnwa.gov

Open data published by data.auburnwa.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.auburnwa.gov
- **API:** https://data.auburnwa.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Auburn Spending

`government.data_auburnwa_data_top1.get` · `GET /resource/5d6n-nfb7.json` · passed 3/3 live tests, ~530 ms

Example:

```json
{
  "action": "government.data_auburnwa_data_top1.get",
  "inputs": {}
}
```

### Auburn Operating Budget

`government.data_auburnwa_data_top2.get` · `GET /resource/224q-xbg8.json` · passed 3/3 live tests, ~163 ms

Example:

```json
{
  "action": "government.data_auburnwa_data_top2.get",
  "inputs": {}
}
```

### US Census Racial Breakdown Dataset

`government.data_auburnwa_data_top3.get` · `GET /resource/yat8-mfng.json` · passed 3/3 live tests, ~157 ms

Example:

```json
{
  "action": "government.data_auburnwa_data_top3.get",
  "inputs": {}
}
```

### Permits

`government.data_auburnwa_data_top4.get` · `GET /resource/fted-8bve.json` · passed 3/3 live tests, ~593 ms

All permits within the City of Auburn.

Example:

```json
{
  "action": "government.data_auburnwa_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.auburnwa.gov

`government.data_auburnwa_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~48 ms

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

## Site map

Crawled 1 page(s) on https://data.auburnwa.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.auburnwa.gov/opensearch.xml

## Not used

- `/resource/{dataset_id}.json`: failed live test: timeout

