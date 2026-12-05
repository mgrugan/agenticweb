# coageo.cabq.gov

Public records and map data published by coageo.cabq.gov in the United States: Neighborhood Associations, Community Planning Areas, Metropolitan Redevelopment Areas.

- **Category:** government
- **Website:** https://coageo.cabq.gov/cabqgeo/rest/services
- **API:** https://coageo.cabq.gov/cabqgeo/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by coageo.cabq.gov

`government.usgis_coageo_cabq_services.list` · `GET /services` · passed 3/3 live tests, ~91 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_coageo_cabq_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Neighborhood Associations (coageo.cabq.gov)

`government.usgis_coageo_cabq_top1.get` · `GET /services/agis/Neighborhood_Associations/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Boundaries of Neighborhood Associations as provided by the Office of Neighborhood Coordination (ONC) in the City of Albuquerque Council Services Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_coageo_cabq_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Community Planning Areas (coageo.cabq.gov)

`government.usgis_coageo_cabq_top2.get` · `GET /services/agis/Community_Planning_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Comprehensive Plan Community Planning Areas (CPA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_coageo_cabq_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Metropolitan Redevelopment Areas (coageo.cabq.gov)

`government.usgis_coageo_cabq_top3.get` · `GET /services/agis/Metropolitan_Redevelopment_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Metropolitan Redevelopment Areas in the City of Albuquerque

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_coageo_cabq_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://coageo.cabq.gov.

