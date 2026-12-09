# data.ct.gov

Open data published by data.ct.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.ct.gov
- **API:** https://data.ct.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### COVID-19 Tests, Cases, and Deaths (By Town) - ARCHIVE

`government.data_ct_data_top1.get` · `GET /resource/28fr-iqnx.json` · passed 3/3 live tests, ~365 ms

DPH is updating and streamlining the COVID-19 cases, deaths, and testing data. As of 6/27/2022, the data will be published in four tables instead of twelve. The COVID-19 Cases, Deaths, and Tests by Day dataset contains cases and test data by date of sample submission. The death data are by date of death. This dataset is updated daily and contains information back to the beginn…

Example:

```json
{
  "action": "government.data_ct_data_top1.get",
  "inputs": {}
}
```

### Search the datasets published on data.ct.gov

`government.data_ct_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~93 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.ct.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_ct_data_datasets.search",
  "inputs": {
    "domains": "data.ct.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.ct.gov

`government.data_ct_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~673 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"28fr-iqnx"` |

Example:

```json
{
  "action": "government.data_ct_data_rows.get",
  "inputs": {
    "dataset_id": "28fr-iqnx"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.ct.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.ct.gov/opensearch.xml

## Not used

- `/resource/egd5-wb6r.json`: failed live test: response exceeds 1000000 bytes
- `/resource/8zbs-9atu.json`: failed live test: timeout
- `/resource/bqve-e8um.json`: failed live test: timeout

