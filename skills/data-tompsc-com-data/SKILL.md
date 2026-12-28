# data.tompsc.com

Open data published by data.tompsc.com: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.tompsc.com
- **API:** https://data.tompsc.com
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Sustainability A

`government.data_tompsc_data_top1.get` · `GET /resource/sc8d-uq58.json` · passed 3/3 live tests, ~243 ms

Total unassigned fund balance and total expenditures & transfers

Example:

```json
{
  "action": "government.data_tompsc_data_top1.get",
  "inputs": {}
}
```

### Mount Pleasant Police Department

`government.data_tompsc_data_top2.get` · `GET /resource/bp9x-7k5s.json` · passed 3/3 live tests, ~899 ms

Mount Pleasant Police Department incident dataset

Example:

```json
{
  "action": "government.data_tompsc_data_top2.get",
  "inputs": {}
}
```

### Operational Excellence B

`government.data_tompsc_data_top3.get` · `GET /resource/g5iz-vigi.json` · passed 3/3 live tests, ~2069 ms

Efficiencies gained in time, steps, and labor & supply cost due to switching from manual work flows to electronic workflows with a new HRIS software

Example:

```json
{
  "action": "government.data_tompsc_data_top3.get",
  "inputs": {}
}
```

### Incident Management B

`government.data_tompsc_data_top4.get` · `GET /resource/vg8e-xgr6.json` · passed 3/3 live tests, ~1612 ms

Percentage of all employee users who are resistant to phishing attacks.

Example:

```json
{
  "action": "government.data_tompsc_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.tompsc.com

`government.data_tompsc_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.tompsc.com"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_tompsc_data_datasets.search",
  "inputs": {
    "domains": "data.tompsc.com",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.tompsc.com

`government.data_tompsc_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~2314 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"sc8d-uq58"` |

Example:

```json
{
  "action": "government.data_tompsc_data_rows.get",
  "inputs": {
    "dataset_id": "sc8d-uq58"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.tompsc.com.
Forms found: 2 (2 search).
OpenSearch: https://data.tompsc.com/opensearch.xml

