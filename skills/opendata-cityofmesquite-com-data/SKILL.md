# opendata.cityofmesquite.com

Open data published by opendata.cityofmesquite.com: search its datasets and read their rows.

- **Category:** government
- **Website:** https://opendata.cityofmesquite.com
- **API:** https://opendata.cityofmesquite.com
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Check Register for Open Checkbook

`government.opendata_cityofmesqu_top1.get` · `GET /resource/6tva-azs5.json` · passed 3/3 live tests, ~536 ms

Ledger level data for Open Checkbook

Example:

```json
{
  "action": "government.opendata_cityofmesqu_top1.get",
  "inputs": {}
}
```

### Openbudget Expenses

`government.opendata_cityofmesqu_top2.get` · `GET /resource/m45q-t8wm.json` · passed 3/3 live tests, ~384 ms

Example:

```json
{
  "action": "government.opendata_cityofmesqu_top2.get",
  "inputs": {}
}
```

### Vendor

`government.opendata_cityofmesqu_top3.get` · `GET /resource/qnqi-i9bs.json` · passed 3/3 live tests, ~404 ms

Vendor file

Example:

```json
{
  "action": "government.opendata_cityofmesqu_top3.get",
  "inputs": {}
}
```

### Open Budget Revenues

`government.opendata_cityofmesqu_top4.get` · `GET /resource/knf8-tn36.json` · passed 3/3 live tests, ~402 ms

Revenues dataset for Open Budget

Example:

```json
{
  "action": "government.opendata_cityofmesqu_top4.get",
  "inputs": {}
}
```

### Search the datasets published on opendata.cityofmesquite.com

`government.opendata_cityofmesqu_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~78 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"opendata.cityofmesquite.com"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_cityofmesqu_datasets.search",
  "inputs": {
    "domains": "opendata.cityofmesquite.com",
    "limit": 10
  }
}
```

### Get rows from any dataset on opendata.cityofmesquite.com

`government.opendata_cityofmesqu_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~328 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"6tva-azs5"` |

Example:

```json
{
  "action": "government.opendata_cityofmesqu_rows.get",
  "inputs": {
    "dataset_id": "6tva-azs5"
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.cityofmesquite.com.
Forms found: 2 (2 search).
OpenSearch: https://opendata.cityofmesquite.com/opensearch.xml

