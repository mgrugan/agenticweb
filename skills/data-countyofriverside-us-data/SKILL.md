# data.countyofriverside.us

Open data published by data.countyofriverside.us: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.countyofriverside.us
- **API:** https://data.countyofriverside.us
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### System Of Record Inventory - SB272 Published List

`government.data_countyofriversi_top3.get` · `GET /resource/qu7i-8h8t.json` · passed 3/3 live tests, ~252 ms

In accordance with California SB 272, Riverside County provides a list of enterprise systems of record. These are systems that are used across multiple departments or that contain information collected about the public and are systems that serve as original sources of data within the county. This catalog will be reviewed and updated in July of each year.

Example:

```json
{
  "action": "government.data_countyofriversi_top3.get",
  "inputs": {}
}
```

### San Jacinto Daily Rainfall - Station 186

`government.data_countyofriversi_top4.get` · `GET /resource/irhj-j2uf.json` · passed 3/3 live tests, ~246 ms

Daily Rainfall for Station 186 in San Jacinto from 2/1/1940 to 12/31/15. Daily Rainfall is collected by a volunteer observer who reads the gauge everyday at the same time (8AM). In more recent years the data at important record sites is collected by automatic rain gauges. This data is collected to help analyze rainfall totals in specific areas. This supports RCFC's efforts to…

Example:

```json
{
  "action": "government.data_countyofriversi_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.countyofriverside.us

`government.data_countyofriversi_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.countyofriverside.us"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_countyofriversi_datasets.search",
  "inputs": {
    "domains": "data.countyofriverside.us",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.countyofriverside.us

`government.data_countyofriversi_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"35yn-v8ur"` |

Example:

```json
{
  "action": "government.data_countyofriversi_rows.get",
  "inputs": {
    "dataset_id": "35yn-v8ur"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.countyofriverside.us.
Forms found: 2 (2 search).
OpenSearch: https://data.countyofriverside.us/opensearch.xml

## Not used

- `/resource/35yn-v8ur.json`: failed live test: unstable response shape
- `/resource/swwh-4ka9.json`: failed live test: unstable response shape

