# data.sustainablesm.org

Open data published by data.sustainablesm.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.sustainablesm.org
- **API:** https://data.sustainablesm.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Signal Timing

`government.data_sustainablesm_d_top1.get` · `GET /resource/etxy-jrx8.json` · passed 3/3 live tests, ~872 ms

The ATMS project has been divided into a multi-phased implementation plan, as described below. Phase 1 (Complete): Phase 1 included the downtown section of 4th Street and extended between California Avenue and Olympic Drive. The project was completed in June 2006. Phase 2 (Complete): Phase 2 included traffic signal improvements in the Downtown area bounded by, and including, O…

Example:

```json
{
  "action": "government.data_sustainablesm_d_top1.get",
  "inputs": {}
}
```

### SLE3 Cost Of Living Rent Burden

`government.data_sustainablesm_d_top2.get` · `GET /resource/pgae-wuy7.json` · passed 3/3 live tests, ~891 ms

The U.S. Department of Housing and Urban Development (HUD) maintains that tenants are rent burdened if more than 30 percent of household income is used for rent. Data is collected via the US Census ACS 5-year estimates.

Example:

```json
{
  "action": "government.data_sustainablesm_d_top2.get",
  "inputs": {}
}
```

### Community Energy Use

`government.data_sustainablesm_d_top3.get` · `GET /resource/6aix-vuig.json` · passed 3/3 live tests, ~2456 ms

Electricity use, natural gas use, solar and building emissions data for residential and commercial sectors

Example:

```json
{
  "action": "government.data_sustainablesm_d_top3.get",
  "inputs": {}
}
```

### RC 5 GHG Emissions

`government.data_sustainablesm_d_top4.get` · `GET /resource/sk5f-pnp5.json` · passed 3/3 live tests, ~3197 ms

Carbon emissions are generated from the use of fossil fuels, primarily coal, natural gas, gasoline and diesel. Fossil fuels consumed at the community level as well as the City operations level are tracked and converted into carbon dioxide equivalents (metric tons or MTCO2e). The City develops plans, policies and programs to help reduce the carbon footprint of the community and…

Example:

```json
{
  "action": "government.data_sustainablesm_d_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.sustainablesm.org

`government.data_sustainablesm_d_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.sustainablesm.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_sustainablesm_d_datasets.search",
  "inputs": {
    "domains": "data.sustainablesm.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.sustainablesm.org

`government.data_sustainablesm_d_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~2534 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"etxy-jrx8"` |

Example:

```json
{
  "action": "government.data_sustainablesm_d_rows.get",
  "inputs": {
    "dataset_id": "etxy-jrx8"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.sustainablesm.org.
Forms found: 2 (2 search).
OpenSearch: https://data.sustainablesm.org/opensearch.xml

