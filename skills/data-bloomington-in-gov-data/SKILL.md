# data.bloomington.in.gov

Open data published by data.bloomington.in.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.bloomington.in.gov
- **API:** https://data.bloomington.in.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Calls for Service

`government.data_bloomington_in_top1.get` · `GET /resource/t5xf-ggw6.json` · passed 3/3 live tests, ~221 ms

Information from the Bloomington Police Department on all calls for service received. Key code for Race: A- Asian/Pacific Island, Non-Hispanic B- African American, Non-Hispanic C- Hawaiian/Other Pacific Island, Hispanic H- Hawaiian/Other Pacific Island, Non-Hispanic I- Indian/Alaskan Native, Non-Hispanic K- African American, Hispanic L- Caucasian, Hispanic N- Indian/Alaskan Na…

Example:

```json
{
  "action": "government.data_bloomington_in_top1.get",
  "inputs": {}
}
```

### City of Bloomington Sars CoV-2 (COVID-19) Wastewater Monitoring

`government.data_bloomington_in_top2.get` · `GET /resource/yv82-z42g.json` · passed 3/3 live tests, ~343 ms

The City of Bloomington Utilities (CBU) in cooperation with the Indiana Finance Authority is participating in a monitoring program which tests wastewater for coronavirus. From August through December of 2020, wastewater professionals from CBU collected samples three times each week at eight sites across Bloomington, including each of the two wastewater treatment plants. Throug…

Example:

```json
{
  "action": "government.data_bloomington_in_top2.get",
  "inputs": {}
}
```

### Accidents

`government.data_bloomington_in_top3.get` · `GET /resource/vf95-pwwj.json` · passed 3/3 live tests, ~465 ms

Bloomington Police Department Calls for Service that reported an accident. Note that this is every call for service that documents an accident, regardless of the outcome of the accident. Not all accidents become State Crash Reports, and, therefore, the data contained in this set will not match accident data supplied by the Indiana State Police.This set of raw data contains inf…

Example:

```json
{
  "action": "government.data_bloomington_in_top3.get",
  "inputs": {}
}
```

### Open311

`government.data_bloomington_in_top4.get` · `GET /resource/aw6y-t4ix.json` · passed 3/3 live tests, ~692 ms

Comprehensive activity from our Open311 system, uReport.

Example:

```json
{
  "action": "government.data_bloomington_in_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.bloomington.in.gov

`government.data_bloomington_in_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.bloomington.in.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_bloomington_in_datasets.search",
  "inputs": {
    "domains": "data.bloomington.in.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.bloomington.in.gov

`government.data_bloomington_in_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"t5xf-ggw6"` |

Example:

```json
{
  "action": "government.data_bloomington_in_rows.get",
  "inputs": {
    "dataset_id": "t5xf-ggw6"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.bloomington.in.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.bloomington.in.gov/opensearch.xml

