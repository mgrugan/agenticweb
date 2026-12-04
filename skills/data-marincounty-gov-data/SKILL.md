# data.marincounty.gov

Open data published by data.marincounty.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.marincounty.gov
- **API:** https://data.marincounty.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### County Sheriff Reported Crimes

`government.data_marincounty_dat_top1.get` · `GET /resource/ahxi-5nsc.json` · passed 3/3 live tests, ~518 ms

Reported crimes of the Marin County Sheriff's Department. Data is updated every four hours. Data begins as of January 1, 2013. Each reported crime includes its date/time, approximate location, crime type, and crime classification. NOTE: For the safety and security of victims of crimes, street address locations, other than reported street intersections or highway locations, are…

Example:

```json
{
  "action": "government.data_marincounty_dat_top1.get",
  "inputs": {}
}
```

### Job Classifications and Pay Rates

`government.data_marincounty_dat_top2.get` · `GET /resource/w7uw-fvda.json` · passed 3/3 live tests, ~279 ms

The job title, job class code, hours per pay period, number of steps, hourly step rates, and yearly step rates per job classification.

Example:

```json
{
  "action": "government.data_marincounty_dat_top2.get",
  "inputs": {}
}
```

### Building Permit

`government.data_marincounty_dat_top3.get` · `GET /resource/mkbn-caye.json` · passed 3/3 live tests, ~733 ms

Detailed information about each residential or commercial building permit processed by, and under the jurisdiction of, Marin County. Data is updated daily and covers the time period beginning January 1, 2014 until the present. Simpler permits, which are issued on demand, have issued dates but do not have received dates nor plan approval dates. More complex permits that involve…

Example:

```json
{
  "action": "government.data_marincounty_dat_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.marincounty.gov

`government.data_marincounty_dat_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~373 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.marincounty.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_marincounty_dat_datasets.search",
  "inputs": {
    "domains": "data.marincounty.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.marincounty.gov

`government.data_marincounty_dat_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~419 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"ahxi-5nsc"` |

Example:

```json
{
  "action": "government.data_marincounty_dat_rows.get",
  "inputs": {
    "dataset_id": "ahxi-5nsc"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.marincounty.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.marincounty.gov/opensearch.xml

## Not used

- `/resource/73zb-z5me.json`: failed live test: response exceeds 1000000 bytes

