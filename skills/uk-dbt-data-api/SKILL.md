# UK Department for Business and Trade Data

Versioned UK trade and business datasets, including the UK tariff and large companies' payment practices reports: list datasets and their published versions.

- **Category:** government
- **Website:** https://data.api.trade.gov.uk/
- **API:** https://data.api.trade.gov.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List published datasets

`government.uk_dbt_data_api_datasets.list` · `GET /v1/datasets` · passed 3/3 live tests, ~735 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.uk_dbt_data_api_datasets.list",
  "inputs": {
    "format": "json"
  }
}
```

### List versions of a dataset

`government.uk_dbt_data_api_datasets.get` · `GET /v1/datasets/{dataset_id}/versions` · passed 3/3 live tests, ~364 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"uk-business-payment-practices"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.uk_dbt_data_api_datasets.get",
  "inputs": {
    "dataset_id": "uk-business-payment-practices",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://data.api.trade.gov.uk.

