# data.modestogov.com

Open data published by data.modestogov.com: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.modestogov.com
- **API:** https://data.modestogov.com
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### FIN - Purchase Orders and Requisitions

`government.data_modestogov_data_top1.get` · `GET /resource/jgyz-s42v.json` · passed 3/3 live tests, ~153 ms

This dataset provides data on monthly purchase requisitions and purchase orders.

Example:

```json
{
  "action": "government.data_modestogov_data_top1.get",
  "inputs": {}
}
```

### FIN - Weekly AP Transactions

`government.data_modestogov_data_top2.get` · `GET /resource/5qnw-bnyf.json` · passed 3/3 live tests, ~133 ms

This dataset provides data regarding weekly Accounts Payable (AP) vendor transactions.

Example:

```json
{
  "action": "government.data_modestogov_data_top2.get",
  "inputs": {}
}
```

### ESD - Tree Trimming

`government.data_modestogov_data_top3.get` · `GET /resource/f4ua-r397.json` · passed 3/3 live tests, ~857 ms

This dataset contains tree maintenance data for City Parks and Trails.

Example:

```json
{
  "action": "government.data_modestogov_data_top3.get",
  "inputs": {}
}
```

### CED - RHSP - Inspections Completed

`government.data_modestogov_data_top4.get` · `GET /resource/64zp-jikm.json` · passed 3/3 live tests, ~1746 ms

Rental Housing Safety Program data on inspections completed.

Example:

```json
{
  "action": "government.data_modestogov_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.modestogov.com

`government.data_modestogov_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~727 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.modestogov.com"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_modestogov_data_datasets.search",
  "inputs": {
    "domains": "data.modestogov.com",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.modestogov.com

`government.data_modestogov_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"jgyz-s42v"` |

Example:

```json
{
  "action": "government.data_modestogov_data_rows.get",
  "inputs": {
    "dataset_id": "jgyz-s42v"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.modestogov.com.
Forms found: 2 (2 search).
OpenSearch: https://data.modestogov.com/opensearch.xml

