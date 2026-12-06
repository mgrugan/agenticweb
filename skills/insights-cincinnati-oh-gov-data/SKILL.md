# insights.cincinnati-oh.gov

Open data published by insights.cincinnati-oh.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://insights.cincinnati-oh.gov
- **API:** https://insights.cincinnati-oh.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Financial Freedom Survey Data

`government.insights_cincinnati_top1.get` · `GET /resource/iabu-xshd.json` · passed 3/3 live tests, ~268 ms

The City partnered with Burke, Inc. and The Voice of Your Costumer research and marketing firms to conduct a statistically significant survey of over 1,000 residents, including 500 Black/ African American residents to understand barriers around reaching financial freedom. The survey insights uncovered racial disparities around job mobility, housing (rental and homeownership),…

Example:

```json
{
  "action": "government.insights_cincinnati_top1.get",
  "inputs": {}
}
```

### Search the datasets published on insights.cincinnati-oh.gov

`government.insights_cincinnati_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"insights.cincinnati-oh.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.insights_cincinnati_datasets.search",
  "inputs": {
    "domains": "insights.cincinnati-oh.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on insights.cincinnati-oh.gov

`government.insights_cincinnati_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"iabu-xshd"` |

Example:

```json
{
  "action": "government.insights_cincinnati_rows.get",
  "inputs": {
    "dataset_id": "iabu-xshd"
  }
}
```

## Site map

Crawled 1 page(s) on https://insights.cincinnati-oh.gov.
Forms found: 2 (2 search).

