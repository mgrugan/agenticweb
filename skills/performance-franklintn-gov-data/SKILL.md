# performance.franklintn.gov

Open data published by performance.franklintn.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://performance.franklintn.gov
- **API:** https://performance.franklintn.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Police Stats

`government.performance_franklin_top1.get` · `GET /resource/svmj-n3dg.json` · passed 3/3 live tests, ~4030 ms

Police Statistics for the City of Franklin compares crime rates (violent and property) and clearance rates (violent and property) vs. national averages.

Example:

```json
{
  "action": "government.performance_franklin_top1.get",
  "inputs": {}
}
```

### Eco Devo Stats

`government.performance_franklin_top2.get` · `GET /resource/84dc-69ii.json` · passed 3/3 live tests, ~1351 ms

A variety of economic indicators, financial indicators and measurements for the overall health of the economy in Franklin.

Example:

```json
{
  "action": "government.performance_franklin_top2.get",
  "inputs": {}
}
```

### BNS Stats

`government.performance_franklin_top3.get` · `GET /resource/5uvn-iiub.json` · passed 3/3 live tests, ~322 ms

Statistical Information from the City's Building and Neighborhood Services Department (Codes, Building and Permits)

Example:

```json
{
  "action": "government.performance_franklin_top3.get",
  "inputs": {}
}
```

### Transportation Stats

`government.performance_franklin_top4.get` · `GET /resource/u5ad-k4nm.json` · passed 3/3 live tests, ~1223 ms

Transportation Statistics from the City of Franklin, Tennessee

Example:

```json
{
  "action": "government.performance_franklin_top4.get",
  "inputs": {}
}
```

### Search the datasets published on performance.franklintn.gov

`government.performance_franklin_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~73 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"performance.franklintn.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.performance_franklin_datasets.search",
  "inputs": {
    "domains": "performance.franklintn.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on performance.franklintn.gov

`government.performance_franklin_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1712 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"svmj-n3dg"` |

Example:

```json
{
  "action": "government.performance_franklin_rows.get",
  "inputs": {
    "dataset_id": "svmj-n3dg"
  }
}
```

## Site map

Crawled 1 page(s) on https://performance.franklintn.gov.
Forms found: 2 (2 search).
OpenSearch: https://performance.franklintn.gov/opensearch.xml

