# data.mmcp.ms.gov

Open data published by data.mmcp.ms.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.mmcp.ms.gov
- **API:** https://data.mmcp.ms.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Special Overlay

`government.data_mmcp_ms_data_top1.get` · `GET /resource/uis2-jyrp.json` · passed 3/3 live tests, ~2389 ms

Example:

```json
{
  "action": "government.data_mmcp_ms_data_top1.get",
  "inputs": {}
}
```

### Harrison County Polling Places

`government.data_mmcp_ms_data_top3.get` · `GET /resource/nz9k-wrc9.json` · passed 3/3 live tests, ~294 ms

Harrison County Polling Places updated in 2014 to coincide with the Voting Precincts as a result of the 2010 US Census.

Example:

```json
{
  "action": "government.data_mmcp_ms_data_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.mmcp.ms.gov

`government.data_mmcp_ms_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~361 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.mmcp.ms.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_mmcp_ms_data_datasets.search",
  "inputs": {
    "domains": "data.mmcp.ms.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.mmcp.ms.gov

`government.data_mmcp_ms_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~2624 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"uis2-jyrp"` |

Example:

```json
{
  "action": "government.data_mmcp_ms_data_rows.get",
  "inputs": {
    "dataset_id": "uis2-jyrp"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.mmcp.ms.gov.
Forms found: 2 (2 search).

## Not used

- `/resource/quj8-9rcw.json`: failed live test: response exceeds 1000000 bytes
- `/resource/6ycj-yibh.json`: failed live test: response exceeds 1000000 bytes

