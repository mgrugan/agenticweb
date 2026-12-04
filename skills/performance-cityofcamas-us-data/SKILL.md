# performance.cityofcamas.us

Open data published by performance.cityofcamas.us: search its datasets and read their rows.

- **Category:** government
- **Website:** https://performance.cityofcamas.us
- **API:** https://performance.cityofcamas.us
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Employee Position IDs

`government.performance_cityofca_top1.get` · `GET /resource/8ue9-her7.json` · passed 3/3 live tests, ~1772 ms

Current and approved Camas employee positions.

Example:

```json
{
  "action": "government.performance_cityofca_top1.get",
  "inputs": {}
}
```

### FD- Datasets

`government.performance_cityofca_top2.get` · `GET /resource/emy4-qnse.json` · passed 3/3 live tests, ~491 ms

Fire Department datasets, including Fire, Emergency Medical Services, and Fire Marshal's office.

Example:

```json
{
  "action": "government.performance_cityofca_top2.get",
  "inputs": {}
}
```

### Capital Project Funding

`government.performance_cityofca_top3.get` · `GET /resource/5edh-h5wh.json` · passed 3/3 live tests, ~209 ms

A list of all capital projects budgeted for the biennium, including yearly budget amounts and funding sources.

Example:

```json
{
  "action": "government.performance_cityofca_top3.get",
  "inputs": {}
}
```

### PW- Utility Datasets

`government.performance_cityofca_top4.get` · `GET /resource/w4yn-4qvc.json` · passed 3/3 live tests, ~172 ms

Public Works utility datasets such as water, sewer, and solid waste

Example:

```json
{
  "action": "government.performance_cityofca_top4.get",
  "inputs": {}
}
```

### Search the datasets published on performance.cityofcamas.us

`government.performance_cityofca_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"performance.cityofcamas.us"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.performance_cityofca_datasets.search",
  "inputs": {
    "domains": "performance.cityofcamas.us",
    "limit": 10
  }
}
```

### Get rows from any dataset on performance.cityofcamas.us

`government.performance_cityofca_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1282 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"8ue9-her7"` |

Example:

```json
{
  "action": "government.performance_cityofca_rows.get",
  "inputs": {
    "dataset_id": "8ue9-her7"
  }
}
```

## Site map

Crawled 1 page(s) on https://performance.cityofcamas.us.
Forms found: 2 (2 search).
OpenSearch: https://performance.cityofcamas.us/opensearch.xml

