# data.somervillema.gov

Open data published by data.somervillema.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.somervillema.gov
- **API:** https://data.somervillema.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Police Data: Crime Reports

`government.data_somervillema_da_top1.get` · `GET /resource/aghs-hqvg.json` · passed 3/3 live tests, ~457 ms

This dataset contains crime reports from the City of Somerville Police Department's records management system from 2017 to present. Each data point represents an incident, which may involve multiple offenses (the most severe offense is provided here). Incidents deemed sensitive by enforcement agencies are included in the data set but are stripped of time or location informatio…

Example:

```json
{
  "action": "government.data_somervillema_da_top1.get",
  "inputs": {}
}
```

### Bicycle & Pedestrian Counts

`government.data_somervillema_da_top2.get` · `GET /resource/qu9x-4xq5.json` · passed 3/3 live tests, ~255 ms

The annual bike and pedestrian count is a volunteer data collection effort each fall that helps the City understand where and how many people are biking and walking in Somerville, and how those numbers are changing over time. This program has been taking place each year since 2010. Counts are collected Tuesday, Wednesday, or Thursday for one hour in the morning and evening usi…

Example:

```json
{
  "action": "government.data_somervillema_da_top2.get",
  "inputs": {}
}
```

### 311 Service, Information, and Feedback Requests

`government.data_somervillema_da_top3.get` · `GET /resource/4pyi-uqq6.json` · passed 3/3 live tests, ~1297 ms

This dataset includes data starting in July 2015. This dataset was updated in November 2023 to include Feedback and Information Requests in addition to Service Requests. Please redownload the data for the most up to date information. This dataset will be updated monthly.

Example:

```json
{
  "action": "government.data_somervillema_da_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.somervillema.gov

`government.data_somervillema_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~183 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.somervillema.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_somervillema_da_datasets.search",
  "inputs": {
    "domains": "data.somervillema.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.somervillema.gov

`government.data_somervillema_da_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~256 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"aghs-hqvg"` |

Example:

```json
{
  "action": "government.data_somervillema_da_rows.get",
  "inputs": {
    "dataset_id": "aghs-hqvg"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.somervillema.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.somervillema.gov/opensearch.xml

## Not used

- `/resource/mtik-28va.json`: failed live test: response exceeds 1000000 bytes

