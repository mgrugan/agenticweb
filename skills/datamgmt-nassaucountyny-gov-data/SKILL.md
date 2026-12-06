# datamgmt.nassaucountyny.gov

Open data published by datamgmt.nassaucountyny.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://datamgmt.nassaucountyny.gov
- **API:** https://datamgmt.nassaucountyny.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### 2022 NIFA Conformed Budget Expenditures

`government.datamgmt_nassaucount_top1.get` · `GET /resource/jnuh-8cn8.json` · passed 3/3 live tests, ~274 ms

Example:

```json
{
  "action": "government.datamgmt_nassaucount_top1.get",
  "inputs": {}
}
```

### ARPA Total Spending

`government.datamgmt_nassaucount_top2.get` · `GET /resource/kwpd-uzf7.json` · passed 3/3 live tests, ~240 ms

Example:

```json
{
  "action": "government.datamgmt_nassaucount_top2.get",
  "inputs": {}
}
```

### Sales Tax, Assessed Value and Estimated Actual Value of Taxable Property

`government.datamgmt_nassaucount_top3.get` · `GET /resource/mz5n-mrnr.json` · passed 3/3 live tests, ~385 ms

Dollars in thousands ($,000s). Sales Tax revenues include preempted sales tax in lieu of property taxes.

Example:

```json
{
  "action": "government.datamgmt_nassaucount_top3.get",
  "inputs": {}
}
```

### OSC Fiscal Stress Score

`government.datamgmt_nassaucount_top4.get` · `GET /resource/dxjw-2zkc.json` · passed 3/3 live tests, ~200 ms

Example:

```json
{
  "action": "government.datamgmt_nassaucount_top4.get",
  "inputs": {}
}
```

### Search the datasets published on datamgmt.nassaucountyny.gov

`government.datamgmt_nassaucount_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~143 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"datamgmt.nassaucountyny.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.datamgmt_nassaucount_datasets.search",
  "inputs": {
    "domains": "datamgmt.nassaucountyny.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on datamgmt.nassaucountyny.gov

`government.datamgmt_nassaucount_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~301 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"jnuh-8cn8"` |

Example:

```json
{
  "action": "government.datamgmt_nassaucount_rows.get",
  "inputs": {
    "dataset_id": "jnuh-8cn8"
  }
}
```

## Site map

Crawled 1 page(s) on https://datamgmt.nassaucountyny.gov.
Forms found: 2 (2 search).
OpenSearch: https://datamgmt.nassaucountyny.gov/opensearch.xml

