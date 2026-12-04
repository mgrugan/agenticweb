# data.smcgov.org

Open data published by data.smcgov.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.smcgov.org
- **API:** https://data.smcgov.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Parcels

`government.data_smcgov_data_top2.get` · `GET /resource/nr6j-72z7.json` · passed 3/3 live tests, ~999 ms

Active Parcels for the County of San Mateo

Example:

```json
{
  "action": "government.data_smcgov_data_top2.get",
  "inputs": {}
}
```

### Rotating Image Banner

`government.data_smcgov_data_top3.get` · `GET /resource/4ic8-hznc.json` · passed 3/3 live tests, ~1521 ms

Example:

```json
{
  "action": "government.data_smcgov_data_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.smcgov.org

`government.data_smcgov_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~235 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.smcgov.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_smcgov_data_datasets.search",
  "inputs": {
    "domains": "data.smcgov.org",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.smcgov.org.
Forms found: 3 (3 search).
OpenSearch: https://data.smcgov.org/opensearch.xml

## Not used

- `/resource/g5sj-6zp8.json`: failed live test: response exceeds 1000000 bytes
- `/resource/qdgi-sm3p.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

