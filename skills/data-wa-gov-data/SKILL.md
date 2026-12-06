# data.wa.gov

Open data published by data.wa.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.wa.gov
- **API:** https://data.wa.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lobbyist Compensation and Expenses by Source

`government.data_wa_data_top3.get` · `GET /resource/9nnw-c693.json` · passed 3/3 live tests, ~450 ms

This dataset contains compensation and expense summaries from monthly lobbying reports. Includes one record per client who paid compensation or incurred expenses during the filing period. Records for lobbyist firm expenses not reimbursed by clients are also included. Reports with no compensation or expenses have no records in this dataset. This dataset is a best-effort by the…

Example:

```json
{
  "action": "government.data_wa_data_top3.get",
  "inputs": {}
}
```

### WA Tax Exemptions - Potential Eligibility by Make/Model Excluding Vehicle Pri…

`government.data_wa_data_top4.get` · `GET /resource/aug9-4a7g.json` · passed 3/3 live tests, ~279 ms

This list is based on vehicle descriptions. Only fuel cell electric vehicles that meet the requirements in RCW 82.12.817 qualify for the tax exemption. To be eligible, the sale or lease must occur before June 30, 2029. The clean alternative fuel vehicle exemptions under RCW 82.08.9999 and RCW 82.12.9999, which applied to qualifying new or used clean alternative fuel vehicles,…

Example:

```json
{
  "action": "government.data_wa_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.wa.gov

`government.data_wa_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~149 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.wa.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_wa_data_datasets.search",
  "inputs": {
    "domains": "data.wa.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.wa.gov

`government.data_wa_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~272 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"qxh8-f4bd"` |

Example:

```json
{
  "action": "government.data_wa_data_rows.get",
  "inputs": {
    "dataset_id": "qxh8-f4bd"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.wa.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.wa.gov/opensearch.xml

## Not used

- `/resource/qxh8-f4bd.json`: failed live test: timeout
- `/resource/nuwx-ay5h.json`: failed live test: response exceeds 1000000 bytes

