# data.countyofriverside.us

Open data published by data.countyofriverside.us: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.countyofriverside.us
- **API:** https://data.countyofriverside.us
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Check Book

`government.data_countyofriversi_top2.get` · `GET /resource/swwh-4ka9.json` · passed 3/3 live tests, ~471 ms

County of Riverside Open Expenditures

Example:

```json
{
  "action": "government.data_countyofriversi_top2.get",
  "inputs": {}
}
```

### System Of Record Inventory - SB272 Published List

`government.data_countyofriversi_top3.get` · `GET /resource/qu7i-8h8t.json` · passed 3/3 live tests, ~1426 ms

In accordance with California SB 272, Riverside County provides a list of enterprise systems of record. These are systems that are used across multiple departments or that contain information collected about the public and are systems that serve as original sources of data within the county. This catalog will be reviewed and updated in July of each year.

Example:

```json
{
  "action": "government.data_countyofriversi_top3.get",
  "inputs": {}
}
```

### Behavioral Health

`government.data_countyofriversi_top4.get` · `GET /resource/mv29-2hwv.json` · passed 3/3 live tests, ~224 ms

This data is recorded in the Riverside University Health Systems-BH electronic health record. The report is an aggregated summary of the unduplicated clients served by RUHS-BH in a Fiscal Year. The data set is a de-indentified extraction of the unduplicated clients served in a Fiscal Year and includes the characteristics of the population including: age; Race/Ethnicity, Gender…

Example:

```json
{
  "action": "government.data_countyofriversi_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.countyofriverside.us

`government.data_countyofriversi_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~729 ms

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

## Site map

Crawled 1 page(s) on https://data.countyofriverside.us.
Forms found: 2 (2 search).
OpenSearch: https://data.countyofriverside.us/opensearch.xml

## Not used

- `/resource/35yn-v8ur.json`: failed live test: unstable response shape
- `/resource/{dataset_id}.json`: failed live test: unstable response shape

