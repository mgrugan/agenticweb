# cohesiondata.ec.europa.eu

Open data published by cohesiondata.ec.europa.eu: search its datasets and read their rows.

- **Category:** government
- **Website:** https://cohesiondata.ec.europa.eu
- **API:** https://cohesiondata.ec.europa.eu
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### ESIF 2014-2020 FINANCES PLANNED DETAILS

`government.cohesiondata_ec_euro_top1.get` · `GET /resource/e4v6-qrrq.json` · passed 3/3 live tests, ~840 ms

This dataset provides information on planned total and EU financing under the different ESI Funds (2014-2020) in current prices. The data is taken from the adopted financial tables and is broken down by fund, programme, priority axis, thematic objective and category of region (more developed, less developed, etc. where available). It is updated daily to reflect any modificatio…

Example:

```json
{
  "action": "government.cohesiondata_ec_euro_top1.get",
  "inputs": {}
}
```

### ESIF 2014-2020 EU payments (daily update) timeseries

`government.cohesiondata_ec_euro_top2.get` · `GET /resource/gayr-92qh.json` · passed 3/3 live tests, ~1016 ms

**JANUARY 2025: As of January 2025 a new EC IT accounting system is rolled out. EU payment updates will not be published while the new IT system is tested. The data below reflects the position as of end 2024. The daily updating will resume after full and successful roll-out of the underlying systems.** This dataset presents information on EU payments to the ESI Funds programme…

Example:

```json
{
  "action": "government.cohesiondata_ec_euro_top2.get",
  "inputs": {}
}
```

### ESIF 2014-2020 Finance Implementation Details

`government.cohesiondata_ec_euro_top3.get` · `GET /resource/99js-gm52.json` · passed 3/3 live tests, ~1529 ms

This data set provides time series information on the financial implementation on the ground of the 530+ ESI Funded programmes. The data is cumulative, i.e. 2016 values include the finances implemented for 2015. Therefore the value for different years **MUST NOT BE AGGREGATED** The financial implementation data is disaggregated by fund, programme, priority axis, thematic objec…

Example:

```json
{
  "action": "government.cohesiondata_ec_euro_top3.get",
  "inputs": {}
}
```

### SF 2007-2013 Funds Absorption Rate

`government.cohesiondata_ec_euro_top4.get` · `GET /resource/kk86-ceun.json` · passed 3/3 live tests, ~650 ms

This data is refreshed every 24 hours. NB THE DATA IS ONLY AVAILABLE UNTIL END 2016 - AS OF 10/2020 A REQUEST TO EXTEND THE ANNUAL TIMESERIES IS BEING TREATED. EU Cohesion Policy (European Regional Development Fund + Cohesion Fund + European Social Fund) including European Territorial Cooperation. The data presents the annual payments (not cumulative) made by the Commission fr…

Example:

```json
{
  "action": "government.cohesiondata_ec_euro_top4.get",
  "inputs": {}
}
```

### Search the datasets published on cohesiondata.ec.europa.eu

`government.cohesiondata_ec_euro_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~253 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"cohesiondata.ec.europa.eu"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.cohesiondata_ec_euro_datasets.search",
  "inputs": {
    "domains": "cohesiondata.ec.europa.eu",
    "limit": 10
  }
}
```

### Get rows from any dataset on cohesiondata.ec.europa.eu

`government.cohesiondata_ec_euro_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~513 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"e4v6-qrrq"` |

Example:

```json
{
  "action": "government.cohesiondata_ec_euro_rows.get",
  "inputs": {
    "dataset_id": "e4v6-qrrq"
  }
}
```

## Site map

Crawled 1 page(s) on https://cohesiondata.ec.europa.eu.
Forms found: 1 (1 search).
OpenSearch: https://cohesiondata.ec.europa.eu/opensearch.xml

