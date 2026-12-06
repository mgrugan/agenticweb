# data.sf.gov

Open data published by data.sf.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.sf.gov
- **API:** https://data.sf.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Green_Roofs

`government.data_sf_data_top1.get` · `GET /resource/sfnk-6tdn.json` · passed 3/3 live tests, ~174 ms

his layer is the data feeding into the San Francisco Green Roofs web map. This map and further information about green roofs in San Francisco can be found at the Planning Department's Green Roofs website: http://www.sf-planning.org/index.aspx?page=3839. If you know of any other green roofs in San Francisco please contact Andrew Perry (Andrew.Perry@sfgov.org) and he will add it…

Example:

```json
{
  "action": "government.data_sf_data_top1.get",
  "inputs": {}
}
```

### Invest in Neighborhood Areas

`government.data_sf_data_top2.get` · `GET /resource/667d-aah6.json` · passed 3/3 live tests, ~1023 ms

The City of San Francisco owes much of its global appeal to the unique character of its neighborhood commercial districts. OEWD’s Neighborhood Economic Development Division is responsible for the ongoing support and improvement of the City’s many neighborhood commercial districts. The overall goals of the division are to create cleaner, safer and more vibrant neighborhoods in…

Example:

```json
{
  "action": "government.data_sf_data_top2.get",
  "inputs": {}
}
```

### Elect_StAsmbly_Dists

`government.data_sf_data_top4.get` · `GET /resource/bt7b-fdtx.json` · passed 3/3 live tests, ~477 ms

A historical map of the California State Assembly Districts based on the 2011 boundaries.

Example:

```json
{
  "action": "government.data_sf_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.sf.gov

`government.data_sf_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.sf.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_sf_data_datasets.search",
  "inputs": {
    "domains": "data.sf.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.sf.gov

`government.data_sf_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~195 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"sfnk-6tdn"` |

Example:

```json
{
  "action": "government.data_sf_data_rows.get",
  "inputs": {
    "dataset_id": "sfnk-6tdn"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.sf.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.sf.gov/opensearch.xml

## Not used

- `/resource/3nje-yn2u.json`: failed live test: response exceeds 1000000 bytes

