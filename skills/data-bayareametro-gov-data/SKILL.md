# data.bayareametro.gov

Open data published by data.bayareametro.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.bayareametro.gov
- **API:** https://data.bayareametro.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Vital Signs: Life Expectancy – by ZIP Code

`government.data_bayareametro_da_top1.get` · `GET /resource/xym8-u3kc.json` · passed 3/3 live tests, ~3465 ms

VITAL SIGNS INDICATOR Life Expectancy (EQ6) FULL MEASURE NAME Life Expectancy LAST UPDATED April 2017 DESCRIPTION Life expectancy refers to the average number of years a newborn is expected to live if mortality patterns remain the same. The measure reflects the mortality rate across a population for a point in time. DATA SOURCE State of California, Department of Health: Death…

Example:

```json
{
  "action": "government.data_bayareametro_da_top1.get",
  "inputs": {}
}
```

### Projections 2040 by Jurisdiction

`government.data_bayareametro_da_top2.get` · `GET /resource/grqz-amra.json` · passed 3/3 live tests, ~1243 ms

Forecasts for Year 2010 through 2040 containing values for Households by Inc. Quartile; Households; Jobs; Population by Gender, Age; Units; Employed Residents; Population by Age; Population for jurisdictions in the nine county San Francisco Bay Area region.

Example:

```json
{
  "action": "government.data_bayareametro_da_top2.get",
  "inputs": {}
}
```

### Basis Master Data Management

`government.data_bayareametro_da_top3.get` · `GET /resource/2cj2-jfbr.json` · passed 3/3 live tests, ~757 ms

This list identifies data that has been collected for the Bay Area Spatial Information System platform. These datasets support MTC's Analytical Services and Long range Planning efforts and drive decision making and policy development across the agency. The data is managed by the Data & Visualization Team, with assistance from key staff that have been identified as Data Steward…

Example:

```json
{
  "action": "government.data_bayareametro_da_top3.get",
  "inputs": {}
}
```

### Bay Area Census - Households - 2010

`government.data_bayareametro_da_top4.get` · `GET /resource/xh6n-ybth.json` · passed 3/3 live tests, ~1450 ms

Draft dataset for Bay Area Census website prototype. Includes census 2010 households data. Households by marriage, family, and ownership status, as well as householder sex and size.

Example:

```json
{
  "action": "government.data_bayareametro_da_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.bayareametro.gov

`government.data_bayareametro_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~96 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.bayareametro.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_bayareametro_da_datasets.search",
  "inputs": {
    "domains": "data.bayareametro.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.bayareametro.gov

`government.data_bayareametro_da_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1395 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"xym8-u3kc"` |

Example:

```json
{
  "action": "government.data_bayareametro_da_rows.get",
  "inputs": {
    "dataset_id": "xym8-u3kc"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.bayareametro.gov.
Forms found: 2 (2 search).

