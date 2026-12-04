# data.oaklandca.gov

Open data published by data.oaklandca.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.oaklandca.gov
- **API:** https://data.oaklandca.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### CrimeWatch Maps Past 90-Days

`government.data_oaklandca_data_top1.get` · `GET /resource/ym6k-rx7a.json` · passed 3/3 live tests, ~225 ms

The Oakland Police Department provides crime data to the public through the City of Oakland's Crime Watch web site. This site presents the data in a geographic format, which allows users of the information to produce maps and/or reports. The file that you are about to electronically download, copy, or otherwise retrieve by other means is a tabular representation of the same da…

Example:

```json
{
  "action": "government.data_oaklandca_data_top1.get",
  "inputs": {}
}
```

### CrimeWatch Data

`government.data_oaklandca_data_top2.get` · `GET /resource/ppgh-7dqv.json` · passed 3/3 live tests, ~360 ms

A full dataset of CrimeWatch data. The Oakland Police Department provides crime data to the public through the City of Oakland's Crime Watch web site. This site presents the data in a geographic format, which allows users of the information to produce maps and/or reports. The file that you are about to electronically download, copy, or otherwise retrieve by other means is a ta…

Example:

```json
{
  "action": "government.data_oaklandca_data_top2.get",
  "inputs": {}
}
```

### Service requests received by the Oakland Call Center (OAK 311)

`government.data_oaklandca_data_top3.get` · `GET /resource/quth-gb8e.json` · passed 3/3 live tests, ~489 ms

REQUESTID = The service request number. This should be shown as an integer without decimals. 5-digit REQUESTIDs were imported from the Recycling Hotline’s prior tracking system when they switched to the same system as the Oakland Call Center in August 2012. All others are 6 digits. DATETIMEINIT = The Date that the request was initiated. SOURCE = Indicates if the request was re…

Example:

```json
{
  "action": "government.data_oaklandca_data_top3.get",
  "inputs": {}
}
```

### City of Oakland Proposed Policy Budget FY2013-15

`government.data_oaklandca_data_top4.get` · `GET /resource/b8mb-8tti.json` · passed 3/3 live tests, ~1050 ms

Example:

```json
{
  "action": "government.data_oaklandca_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.oaklandca.gov

`government.data_oaklandca_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~1748 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.oaklandca.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_oaklandca_data_datasets.search",
  "inputs": {
    "domains": "data.oaklandca.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.oaklandca.gov

`government.data_oaklandca_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~594 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"ym6k-rx7a"` |

Example:

```json
{
  "action": "government.data_oaklandca_data_rows.get",
  "inputs": {
    "dataset_id": "ym6k-rx7a"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.oaklandca.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.oaklandca.gov/opensearch.xml

