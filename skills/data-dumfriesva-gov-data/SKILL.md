# data.dumfriesva.gov

Open data published by data.dumfriesva.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.dumfriesva.gov
- **API:** https://data.dumfriesva.gov
- **robots.txt:** 55 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Employment by Industry

`government.data_dumfriesva_data_top1.get` · `GET /resource/y4c8-ktup.json` · passed 3/3 live tests, ~1872 ms

This data measure employment by industry in the Town of Dumfries from 2017 to 2021. This information comes from the American Community Survey.

Example:

```json
{
  "action": "government.data_dumfriesva_data_top1.get",
  "inputs": {}
}
```

### Average Customer Service Transaction Time

`government.data_dumfriesva_data_top2.get` · `GET /resource/sktn-p5f6.json` · passed 3/3 live tests, ~264 ms

This data calculates the average time a transaction and wait times per customer occurs with processing time measured in minutes. The customer transactions are by appointment only. It is updated by the 15th every month with full report on previous month's data.

Example:

```json
{
  "action": "government.data_dumfriesva_data_top2.get",
  "inputs": {}
}
```

### Town Permit Processing Time

`government.data_dumfriesva_data_top3.get` · `GET /resource/76tz-5d55.json` · passed 3/3 live tests, ~637 ms

This data set includes all permits fully processed by the Town with processing time measured in days. It is updated by the 15th every month with full report on previous month's data.

Example:

```json
{
  "action": "government.data_dumfriesva_data_top3.get",
  "inputs": {}
}
```

### Budget vs Actual

`government.data_dumfriesva_data_top4.get` · `GET /resource/x4av-ttes.json` · passed 3/3 live tests, ~298 ms

These are the financial reports for Town of Dumfries. Updated at the close of every month. Always one month behind.

Example:

```json
{
  "action": "government.data_dumfriesva_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.dumfriesva.gov

`government.data_dumfriesva_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.dumfriesva.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_dumfriesva_data_datasets.search",
  "inputs": {
    "domains": "data.dumfriesva.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.dumfriesva.gov

`government.data_dumfriesva_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~217 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"y4c8-ktup"` |

Example:

```json
{
  "action": "government.data_dumfriesva_data_rows.get",
  "inputs": {
    "dataset_id": "y4c8-ktup"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.dumfriesva.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.dumfriesva.gov/opensearch.xml

