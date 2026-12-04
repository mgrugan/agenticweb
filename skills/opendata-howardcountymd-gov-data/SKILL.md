# opendata.howardcountymd.gov

Open data published by opendata.howardcountymd.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://opendata.howardcountymd.gov
- **API:** https://opendata.howardcountymd.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Howard County Police Department Call For Service - 2014-2023

`government.opendata_howardcount_top1.get` · `GET /resource/qccx-65fg.json` · passed 3/3 live tests, ~215 ms

Calls for Service by computer aided dispatch (CAD) event type, date, time, location, statistical reporting area (SRA), and beat.

Example:

```json
{
  "action": "government.opendata_howardcount_top1.get",
  "inputs": {}
}
```

### Building, Electrical, Fire, Grading, Mechanical, Plumbing & Sign Permits

`government.opendata_howardcount_top2.get` · `GET /resource/kvz2-j5cj.json` · passed 3/3 live tests, ~694 ms

The related data shows issued permits related to Building, Electrical, Fire, Grading, Mechanical, Plumbing & Sign Permits. This data is updated annually in December and reflects permits filed since May 23rd, 2013.

Example:

```json
{
  "action": "government.opendata_howardcount_top2.get",
  "inputs": {}
}
```

### Fire And Rescue Apparatus Responses: 2012 - 2018

`government.opendata_howardcount_top3.get` · `GET /resource/xvpn-2pnt.json` · passed 3/3 live tests, ~1395 ms

One record for each emergency response by a Fire Department unit, including dispatch and response times, action taken, and counts of personnel which responded. This is an expansion of data available in the Howard County Fire And Rescue Incidents data set. Further detail is available in the Howard County Fire and Rescue Personnel Responses data set.

Example:

```json
{
  "action": "government.opendata_howardcount_top3.get",
  "inputs": {}
}
```

### Fire & Rescue Incidents: 2012 - Present

`government.opendata_howardcount_top4.get` · `GET /resource/f362-6fup.json` · passed 3/3 live tests, ~2514 ms

One record for each emergency on which the Fire Department sent apparatus and personnel. More detail is available in the Apparatus Response and Personnel Response data sets.

Example:

```json
{
  "action": "government.opendata_howardcount_top4.get",
  "inputs": {}
}
```

### Search the datasets published on opendata.howardcountymd.gov

`government.opendata_howardcount_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~455 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"opendata.howardcountymd.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_howardcount_datasets.search",
  "inputs": {
    "domains": "opendata.howardcountymd.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on opendata.howardcountymd.gov

`government.opendata_howardcount_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~673 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"qccx-65fg"` |

Example:

```json
{
  "action": "government.opendata_howardcount_rows.get",
  "inputs": {
    "dataset_id": "qccx-65fg"
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.howardcountymd.gov.
Forms found: 2 (2 search).
OpenSearch: https://opendata.howardcountymd.gov/opensearch.xml

