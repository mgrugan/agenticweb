# data.kcmo.org

Open data published by data.kcmo.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.kcmo.org
- **API:** https://data.kcmo.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Dangerous Buildings List

`government.data_kcmo_data_top1.get` · `GET /resource/ax3m-jhxx.json` · passed 3/3 live tests, ~213 ms

Updated daily. Dangerous Buildings cases are evaluated in accordance with building code standards to determine if they are a candidate for demolition. Private owners are generally given at least 30 days to conduct work to repair or demolish their property before the City will take action. The more severe the damage, the shorter the timeline the property owner has to avoid City…

Example:

```json
{
  "action": "government.data_kcmo_data_top1.get",
  "inputs": {}
}
```

### Kansas City Monthly Car Auction

`government.data_kcmo_data_top2.get` · `GET /resource/7wyi-8tqr.json` · passed 3/3 live tests, ~171 ms

City of Kansas City, Missouri Public Works Department - Tow Services Division 7750 E Front Street Kansas City, MO 64120 Unclaimed Vehicle Auction – February 3, 2026 Auction Rules In order to ensure that order is maintained, acts of theft are eliminated, and to keep the risk of any loss to a minimum on auction days, auction customers must: All buyers must register with the auct…

Example:

```json
{
  "action": "government.data_kcmo_data_top2.get",
  "inputs": {}
}
```

### COVID-19 Case & Death Trends by Date

`government.data_kcmo_data_top3.get` · `GET /resource/nfta-sjx6.json` · passed 3/3 live tests, ~1178 ms

This is an archived dataset & will no longer be updated. Case and Death data related to COVID-19. *As of April 1, 2022 MODHSS is no longer providing negative test data. As a result we will no longer publish total tests per day* Cases are based on the date an individual was tested for COVID-19. Using date tested means counts for most recent dates are likely to change as tests a…

Example:

```json
{
  "action": "government.data_kcmo_data_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.kcmo.org

`government.data_kcmo_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.kcmo.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_kcmo_data_datasets.search",
  "inputs": {
    "domains": "data.kcmo.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.kcmo.org

`government.data_kcmo_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1612 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"ax3m-jhxx"` |

Example:

```json
{
  "action": "government.data_kcmo_data_rows.get",
  "inputs": {
    "dataset_id": "ax3m-jhxx"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.kcmo.org.
Forms found: 2 (2 search).
OpenSearch: https://data.kcmo.org/opensearch.xml

## Not used

- `/resource/7at3-sxhp.json`: failed live test: response exceeds 1000000 bytes

