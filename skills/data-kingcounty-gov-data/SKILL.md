# data.kingcounty.gov

Open data published by data.kingcounty.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.kingcounty.gov
- **API:** https://data.kingcounty.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Adult Jail Booking Dec 1, 2025 to Nov 30, 2026 as of Dec 2, 2026

`government.data_kingcounty_data_top1.get` · `GET /resource/j56h-zgnm.json` · passed 3/3 live tests, ~404 ms

The Jail Bookings Open Data dataset is provided by the King County Department of Adult and Juvenile Detention. The dataset contains adult jail bookings which have occurred within the last twelve months; specific dates are indicated on the web site. The data provided is a snapshot and is current as of the date and time it was extracted from the jail management systems. Every ef…

Example:

```json
{
  "action": "government.data_kingcounty_data_top1.get",
  "inputs": {}
}
```

### 2010 General - Election Results by precinct (complete eCanvass dataset)

`government.data_kingcounty_data_top2.get` · `GET /resource/jet5-cigp.json` · passed 3/3 live tests, ~290 ms

November 2010 election; final/official results by precinct.

Example:

```json
{
  "action": "government.data_kingcounty_data_top2.get",
  "inputs": {}
}
```

### 2009 General - Election Results by precinct (complete eCanvass dataset)

`government.data_kingcounty_data_top3.get` · `GET /resource/c34s-iuef.json` · passed 3/3 live tests, ~3129 ms

November 2009 general election; final/official results by precinct.

Example:

```json
{
  "action": "government.data_kingcounty_data_top3.get",
  "inputs": {}
}
```

### 2012 General - Election Results by precinct (complete eCanvass dataset)

`government.data_kingcounty_data_top4.get` · `GET /resource/u6ig-5qm8.json` · passed 3/3 live tests, ~283 ms

November 2012 general election; final/official results by precinct.

Example:

```json
{
  "action": "government.data_kingcounty_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.kingcounty.gov

`government.data_kingcounty_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.kingcounty.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_kingcounty_data_datasets.search",
  "inputs": {
    "domains": "data.kingcounty.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.kingcounty.gov

`government.data_kingcounty_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~391 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"j56h-zgnm"` |

Example:

```json
{
  "action": "government.data_kingcounty_data_rows.get",
  "inputs": {
    "dataset_id": "j56h-zgnm"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.kingcounty.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.kingcounty.gov/opensearch.xml

