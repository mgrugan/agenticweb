# transparencyarchive.michigan.gov

Open data published by transparencyarchive.michigan.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://transparencyarchive.michigan.gov
- **API:** https://transparencyarchive.michigan.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Open Payments Dataset - Updated

`government.transparencyarchive_top1.get` · `GET /resource/cm42-4y6t.json` · passed 3/3 live tests, ~639 ms

Example:

```json
{
  "action": "government.transparencyarchive_top1.get",
  "inputs": {}
}
```

### Michigan Payments

`government.transparencyarchive_top2.get` · `GET /resource/qvfp-kgs3.json` · passed 3/3 live tests, ~1202 ms

Example:

```json
{
  "action": "government.transparencyarchive_top2.get",
  "inputs": {}
}
```

### Open Payments Dataset

`government.transparencyarchive_top3.get` · `GET /resource/rx5d-wy8u.json` · passed 3/3 live tests, ~1233 ms

Example:

```json
{
  "action": "government.transparencyarchive_top3.get",
  "inputs": {}
}
```

### Search the datasets published on transparencyarchive.michigan.gov

`government.transparencyarchive_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"transparencyarchive.michigan.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.transparencyarchive_datasets.search",
  "inputs": {
    "domains": "transparencyarchive.michigan.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on transparencyarchive.michigan.gov

`government.transparencyarchive_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~320 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"cm42-4y6t"` |

Example:

```json
{
  "action": "government.transparencyarchive_rows.get",
  "inputs": {
    "dataset_id": "cm42-4y6t"
  }
}
```

## Site map

Crawled 1 page(s) on https://transparencyarchive.michigan.gov.
Forms found: 2 (2 search).
OpenSearch: https://transparencyarchive.michigan.gov/opensearch.xml

## Not used

- `/resource/6wft-883a.json`: failed live test: timeout

