# dashboard.plano.gov

Open data published by dashboard.plano.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://dashboard.plano.gov
- **API:** https://dashboard.plano.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### PD - Annual Citizen Survey

`government.dashboard_plano_data_top1.get` · `GET /resource/26i3-3s7m.json` · passed 3/3 live tests, ~1820 ms

Example:

```json
{
  "action": "government.dashboard_plano_data_top1.get",
  "inputs": {}
}
```

### PD - Monthly Satisfaction w/ Police

`government.dashboard_plano_data_top2.get` · `GET /resource/kpry-m7ac.json` · passed 3/3 live tests, ~3408 ms

Example:

```json
{
  "action": "government.dashboard_plano_data_top2.get",
  "inputs": {}
}
```

### Lead & Copper Samples Data

`government.dashboard_plano_data_top3.get` · `GET /resource/fgnq-6nd3.json` · passed 3/3 live tests, ~579 ms

Lead & Copper Samples Data.

Example:

```json
{
  "action": "government.dashboard_plano_data_top3.get",
  "inputs": {}
}
```

### Plano PSC Data

`government.dashboard_plano_data_top4.get` · `GET /resource/rtky-7573.json` · passed 3/3 live tests, ~696 ms

Example:

```json
{
  "action": "government.dashboard_plano_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on dashboard.plano.gov

`government.dashboard_plano_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"dashboard.plano.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.dashboard_plano_data_datasets.search",
  "inputs": {
    "domains": "dashboard.plano.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on dashboard.plano.gov

`government.dashboard_plano_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~2904 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"26i3-3s7m"` |

Example:

```json
{
  "action": "government.dashboard_plano_data_rows.get",
  "inputs": {
    "dataset_id": "26i3-3s7m"
  }
}
```

## Site map

Crawled 1 page(s) on https://dashboard.plano.gov.
Forms found: 2 (2 search).
OpenSearch: https://dashboard.plano.gov/opensearch.xml

