# covid19.buffalony.gov

Open data published by covid19.buffalony.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://covid19.buffalony.gov
- **API:** https://covid19.buffalony.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Survey

`government.covid19_buffalony_da_top1.get` · `GET /resource/i2i5-wej7.json` · passed 3/3 live tests, ~1244 ms

survey

Example:

```json
{
  "action": "government.covid19_buffalony_da_top1.get",
  "inputs": {}
}
```

### 2020 Census Response Rates - Erie County

`government.covid19_buffalony_da_top2.get` · `GET /resource/ndch-g284.json` · passed 3/3 live tests, ~752 ms

This dataset reports the self-response rate of planned census tracts in Erie County to the 2020 Census. The U.S Census Bureau is tracking self-response rates nationwide to help ensure a complete and accurate count. Source link: https://2020census.gov/en/response-rates.html?#

Example:

```json
{
  "action": "government.covid19_buffalony_da_top2.get",
  "inputs": {}
}
```

### 2020 Census Response Rate - Buffalo, NY

`government.covid19_buffalony_da_top3.get` · `GET /resource/ppk3-ivt7.json` · passed 3/3 live tests, ~1071 ms

This dataset reports the self-response rate of Buffalo, NY to the 2020 Census. The U.S Census Bureau is tracking self-response rates nationwide to help ensure a complete and accurate count. Source link: https://2020census.gov/en/response-rates.html?#

Example:

```json
{
  "action": "government.covid19_buffalony_da_top3.get",
  "inputs": {}
}
```

### Buffalo Food Access Research Atlas

`government.covid19_buffalony_da_top4.get` · `GET /resource/rqfk-8nx4.json` · passed 3/3 live tests, ~1264 ms

This data is from the 2017 release of the United States Department of Agriculture Economic Research Service (USDA ERS)'s Food Access Research Atlas.

Example:

```json
{
  "action": "government.covid19_buffalony_da_top4.get",
  "inputs": {}
}
```

### Search the datasets published on covid19.buffalony.gov

`government.covid19_buffalony_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~77 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"covid19.buffalony.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.covid19_buffalony_da_datasets.search",
  "inputs": {
    "domains": "covid19.buffalony.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on covid19.buffalony.gov

`government.covid19_buffalony_da_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1911 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"i2i5-wej7"` |

Example:

```json
{
  "action": "government.covid19_buffalony_da_rows.get",
  "inputs": {
    "dataset_id": "i2i5-wej7"
  }
}
```

## Site map

Crawled 1 page(s) on https://covid19.buffalony.gov.
Forms found: 2 (2 search).
OpenSearch: https://covid19.buffalony.gov/opensearch.xml

