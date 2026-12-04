# data.richmondgov.com

Open data published by data.richmondgov.com: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.richmondgov.com
- **API:** https://data.richmondgov.com
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Business Licenses

`government.data_richmondgov_dat_top1.get` · `GET /resource/hy5d-7dcv.json` · passed 3/3 live tests, ~341 ms

This dataset includes all currently compliant business licenses issued for the current year. The business address provided may be outside the City for out of city businesses licensed to do business within the city, such as contractors. Also, businesses operating as street vendors, peddlers, food carts, etc will use a City Hall address of 900 E Broad Street.

Example:

```json
{
  "action": "government.data_richmondgov_dat_top1.get",
  "inputs": {}
}
```

### New Datasets

`government.data_richmondgov_dat_top2.get` · `GET /resource/uvs3-g9ps.json` · passed 3/3 live tests, ~2056 ms

The most recent batch of new datasets for your perusal!

Example:

```json
{
  "action": "government.data_richmondgov_dat_top2.get",
  "inputs": {}
}
```

### Delinquent Real Estate Taxes (Six Months or More)

`government.data_richmondgov_dat_top3.get` · `GET /resource/83t5-hbac.json` · passed 3/3 live tests, ~220 ms

List of properties that are delinquent on real estate taxes for six months or more

Example:

```json
{
  "action": "government.data_richmondgov_dat_top3.get",
  "inputs": {}
}
```

### City Contracts

`government.data_richmondgov_dat_top4.get` · `GET /resource/xqn7-jvv2.json` · passed 3/3 live tests, ~528 ms

The Open Data portal provides a list of open and closed city contracts for the past 5 years. This data is updated monthly and includes the following: • agency name • contract number • contract dollar amount • supplier name • procurement type • contract description • solicitation type • effective start and end dates To view the city contracts data, click on the Data tab located…

Example:

```json
{
  "action": "government.data_richmondgov_dat_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.richmondgov.com

`government.data_richmondgov_dat_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.richmondgov.com"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_richmondgov_dat_datasets.search",
  "inputs": {
    "domains": "data.richmondgov.com",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.richmondgov.com

`government.data_richmondgov_dat_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~295 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"hy5d-7dcv"` |

Example:

```json
{
  "action": "government.data_richmondgov_dat_rows.get",
  "inputs": {
    "dataset_id": "hy5d-7dcv"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.richmondgov.com.
Forms found: 2 (2 search).
OpenSearch: https://data.richmondgov.com/opensearch.xml

