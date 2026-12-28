# data.mmcp.ms.gov

Open data published by data.mmcp.ms.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.mmcp.ms.gov
- **API:** https://data.mmcp.ms.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Special Overlay

`government.data_mmcp_ms_data_top3.get` · `GET /resource/uis2-jyrp.json` · passed 3/3 live tests, ~3236 ms

Example:

```json
{
  "action": "government.data_mmcp_ms_data_top3.get",
  "inputs": {}
}
```

### Lot Lines

`government.data_mmcp_ms_data_top4.get` · `GET /resource/uaz4-fmd6.json` · passed 3/3 live tests, ~1196 ms

Example:

```json
{
  "action": "government.data_mmcp_ms_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.mmcp.ms.gov

`government.data_mmcp_ms_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~72 ms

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

## Site map

Crawled 1 page(s) on https://data.mmcp.ms.gov.
Forms found: 2 (2 search).

## Not used

- `/resource/jggh-tphn.json`: failed live test: response exceeds 1000000 bytes
- `/resource/quj8-9rcw.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

