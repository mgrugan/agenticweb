# data.bts.gov

Open data published by data.bts.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.bts.gov
- **API:** https://data.bts.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Transportation Services Index and Seasonally-Adjusted Transportation Data

`government.data_bts_data_top1.get` · `GET /resource/bw6n-ddqk.json` · passed 3/3 live tests, ~715 ms

About Transportation Services Index The Transportation Services Index (TSI), created by the U.S. Department of Transportation (DOT), Bureau of Transportation Statistics (BTS), measures the movement of freight and passengers. The index, which is seasonally adjusted, combines available data on freight traffic, as well as passenger travel, that have been weighted to yield a month…

Example:

```json
{
  "action": "government.data_bts_data_top1.get",
  "inputs": {}
}
```

### Border Crossing Entry Data

`government.data_bts_data_top2.get` · `GET /resource/keg4-3bc2.json` · passed 3/3 live tests, ~653 ms

The Bureau of Transportation Statistics (BTS) Border Crossing Data provide summary statistics for inbound crossings at the U.S.-Canada and the U.S.-Mexico border at the port level. Data are available for trucks, trains, buses, personal vehicles, passengers, and pedestrians. Border crossing data are collected at ports of entry by U.S. Customs and Border Protection (CBP). The da…

Example:

```json
{
  "action": "government.data_bts_data_top2.get",
  "inputs": {}
}
```

### Daily Mobility Statistics

`government.data_bts_data_top4.get` · `GET /resource/w96p-f2qv.json` · passed 3/3 live tests, ~946 ms

The Daily Mobility Statistics were derived from a data panel constructed from several mobile data providers, a step taken to address the reduce the risks of geographic and temporal sample bias that would result from using a single data source. In turn, the merged data panel only included data from those mobile devices whose anonymized location data met a set of data quality st…

Example:

```json
{
  "action": "government.data_bts_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.bts.gov

`government.data_bts_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~77 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.bts.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_bts_data_datasets.search",
  "inputs": {
    "domains": "data.bts.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.bts.gov

`government.data_bts_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~872 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"bw6n-ddqk"` |

Example:

```json
{
  "action": "government.data_bts_data_rows.get",
  "inputs": {
    "dataset_id": "bw6n-ddqk"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.bts.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.bts.gov/opensearch.xml

## Not used

- `/resource/crem-w557.json`: failed live test: response exceeds 1000000 bytes

