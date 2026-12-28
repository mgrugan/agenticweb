# data.buffalony.gov

Open data published by data.buffalony.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.buffalony.gov
- **API:** https://data.buffalony.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Neighborhood Metrics 2023

`government.data_buffalony_data_top1.get` · `GET /resource/2hu2-7cik.json` · passed 3/3 live tests, ~2359 ms

This dataset presented is compiled by the Buffalo Urban Renewal Agency (BURA) from the 2023 American Community Survey (ACS). The ACS is an ongoing survey that provides vital information on a yearly basis about our nation and its people. For more information on the survey methodology, procedure, compatibility, history, and more, check out the United States Census Bureau website.

Example:

```json
{
  "action": "government.data_buffalony_data_top1.get",
  "inputs": {}
}
```

### Search the datasets published on data.buffalony.gov

`government.data_buffalony_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.buffalony.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_buffalony_data_datasets.search",
  "inputs": {
    "domains": "data.buffalony.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.buffalony.gov

`government.data_buffalony_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1455 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"2hu2-7cik"` |

Example:

```json
{
  "action": "government.data_buffalony_data_rows.get",
  "inputs": {
    "dataset_id": "2hu2-7cik"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.buffalony.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.buffalony.gov/opensearch.xml

