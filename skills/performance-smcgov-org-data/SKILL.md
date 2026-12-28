# performance.smcgov.org

Open data published by performance.smcgov.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://performance.smcgov.org
- **API:** https://performance.smcgov.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### San Mateo County And California Crime Rates 2000-2014

`government.performance_smcgov_d_top1.get` · `GET /resource/ejv8-n6ca.json` · passed 3/3 live tests, ~1821 ms

Violent and property crime rates per 100,000 population for San Mateo County and the State of California. The total crimes used to calculate the rates for San Mateo County include data from: Sheriff's Department Unincorporated, Atherton, Belmont, Brisbane, Broadmoor, Burlingame, Colma, Daly City, East Palo Alto, Foster City, Half Moon Bay, Hillsborough, Menlo Park, Millbrae, P…

Example:

```json
{
  "action": "government.performance_smcgov_d_top1.get",
  "inputs": {}
}
```

### Public Transit Ridership San Mateo County

`government.performance_smcgov_d_top2.get` · `GET /resource/vfpi-4yek.json` · passed 3/3 live tests, ~4107 ms

Example:

```json
{
  "action": "government.performance_smcgov_d_top2.get",
  "inputs": {}
}
```

### Traditional Housing Affordability Index

`government.performance_smcgov_d_top3.get` · `GET /resource/u77h-e6k9.json` · passed 3/3 live tests, ~2380 ms

The California Association of Realtors (C.A.R) Traditional Housing Affordability Index (HAI) measures the percentage of households that can afford to purchase the median priced home in the state and regions of California based on traditional assumptions. C.A.R. also reports its traditional and first-time buyer indexes for regions and select counties within the state. The HAI i…

Example:

```json
{
  "action": "government.performance_smcgov_d_top3.get",
  "inputs": {}
}
```

### San Mateo County Library Locations

`government.performance_smcgov_d_top4.get` · `GET /resource/t937-nrb6.json` · passed 3/3 live tests, ~3636 ms

Library locations, phone numbers, number of days open per week, and total hours open per week for all San Mateo County libraries.

Example:

```json
{
  "action": "government.performance_smcgov_d_top4.get",
  "inputs": {}
}
```

### Search the datasets published on performance.smcgov.org

`government.performance_smcgov_d_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"performance.smcgov.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.performance_smcgov_d_datasets.search",
  "inputs": {
    "domains": "performance.smcgov.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on performance.smcgov.org

`government.performance_smcgov_d_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1706 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"ejv8-n6ca"` |

Example:

```json
{
  "action": "government.performance_smcgov_d_rows.get",
  "inputs": {
    "dataset_id": "ejv8-n6ca"
  }
}
```

## Site map

Crawled 1 page(s) on https://performance.smcgov.org.
Forms found: 2 (2 search).
OpenSearch: https://performance.smcgov.org/opensearch.xml

