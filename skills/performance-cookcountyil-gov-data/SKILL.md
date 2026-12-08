# performance.cookcountyil.gov

Open data published by performance.cookcountyil.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://performance.cookcountyil.gov
- **API:** https://performance.cookcountyil.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### ACS - Population by Race

`government.performance_cookcoun_top1.get` · `GET /resource/76zv-hit6.json` · passed 3/3 live tests, ~707 ms

American Community Survey 5-Year Estimates, 2010–2017

Example:

```json
{
  "action": "government.performance_cookcoun_top1.get",
  "inputs": {}
}
```

### EPA - Air Quality

`government.performance_cookcoun_top2.get` · `GET /resource/74m2-e6ax.json` · passed 3/3 live tests, ~158 ms

Example:

```json
{
  "action": "government.performance_cookcoun_top2.get",
  "inputs": {}
}
```

### ACS - Median Household Income by Race

`government.performance_cookcoun_top3.get` · `GET /resource/j4ak-uawm.json` · passed 3/3 live tests, ~3637 ms

American Community Survey 5-Year Estimates, 2010–2017

Example:

```json
{
  "action": "government.performance_cookcoun_top3.get",
  "inputs": {}
}
```

### Budget - Historical Preliminary Gaps

`government.performance_cookcoun_top4.get` · `GET /resource/r5h8-zgmh.json` · passed 3/3 live tests, ~110 ms

This dataset measures the gap in expenditures and revenues in the preliminary projected budget for the fiscal year. The preliminary projected budget is calculated mid-way through the fiscal year to gauge whether there will be a budget shortfall.

Example:

```json
{
  "action": "government.performance_cookcoun_top4.get",
  "inputs": {}
}
```

### Search the datasets published on performance.cookcountyil.gov

`government.performance_cookcoun_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"performance.cookcountyil.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.performance_cookcoun_datasets.search",
  "inputs": {
    "domains": "performance.cookcountyil.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on performance.cookcountyil.gov

`government.performance_cookcoun_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~511 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"76zv-hit6"` |

Example:

```json
{
  "action": "government.performance_cookcoun_rows.get",
  "inputs": {
    "dataset_id": "76zv-hit6"
  }
}
```

## Site map

Crawled 1 page(s) on https://performance.cookcountyil.gov.
Forms found: 2 (2 search).
OpenSearch: https://performance.cookcountyil.gov/opensearch.xml

