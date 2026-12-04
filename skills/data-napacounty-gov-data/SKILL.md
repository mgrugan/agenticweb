# data.napacounty.gov

Open data published by data.napacounty.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.napacounty.gov
- **API:** https://data.napacounty.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Office of Traffic Safety Crash Data for Napa County and Selected Cities

`government.data_napacounty_data_top1.get` · `GET /resource/c7ub-ipet.json` · passed 3/3 live tests, ~168 ms

Automobile crash data for Napa County, the City of Napa, American Canyon, Calistoga, St. Helena and Yountville. Data Source: California Office of Traffic Safety This data biography shares the how, who, what, where, when, and why about this dataset. We, the epidemiology team at Napa County Health and Human Services Agency, Public Health Division, created it to help you understa…

Example:

```json
{
  "action": "government.data_napacounty_data_top1.get",
  "inputs": {}
}
```

### CDC WONDER Death Rates

`government.data_napacounty_data_top2.get` · `GET /resource/y2h4-8ipp.json` · passed 3/3 live tests, ~1838 ms

Centers for Disease Control and Prevention, National Center for Health Statistics. National Vital Statistics System, Mortality 2018-2024 on CDC WONDER Online Database, released in 2026. Data are from the Multiple Cause of Death Files, 2018-2024, as compiled from data provided by the 57 vital statistics jurisdictions through the Vital Statistics Cooperative Program. Accessed at…

Example:

```json
{
  "action": "government.data_napacounty_data_top2.get",
  "inputs": {}
}
```

### Search the datasets published on data.napacounty.gov

`government.data_napacounty_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~663 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.napacounty.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_napacounty_data_datasets.search",
  "inputs": {
    "domains": "data.napacounty.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.napacounty.gov

`government.data_napacounty_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~786 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"c7ub-ipet"` |

Example:

```json
{
  "action": "government.data_napacounty_data_rows.get",
  "inputs": {
    "dataset_id": "c7ub-ipet"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.napacounty.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.napacounty.gov/opensearch.xml

## Not used

- `/resource/ecpd-rfk2.json`: failed live test: response exceeds 1000000 bytes
- `/resource/w4ew-xvxp.json`: failed live test: response exceeds 1000000 bytes

