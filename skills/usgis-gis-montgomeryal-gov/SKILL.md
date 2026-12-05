# gis.montgomeryal.gov

Public records and map data published by gis.montgomeryal.gov in the United States: Received 311 Service Requests, Zoning, City Limit.

- **Category:** government
- **Website:** https://gis.montgomeryal.gov/server/rest/services
- **API:** https://gis.montgomeryal.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.montgomeryal.gov

`government.usgis_gis_montgomery_services.list` · `GET /services` · passed 3/3 live tests, ~460 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_montgomery_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Received 311 Service Requests (gis.montgomeryal.gov)

`government.usgis_gis_montgomery_top1.get` · `GET /services/HostedDatasets/Received_311_Service_Request/MapServer/0/query` · passed 3/3 live tests, ~914 ms

This feature layer dataset displays the 311 service requests that have been received by the City of Montgomery.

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
  "action": "government.usgis_gis_montgomery_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning (gis.montgomeryal.gov)

`government.usgis_gis_montgomery_top2.get` · `GET /services/Zoning/MapServer/0/query` · passed 3/3 live tests, ~634 ms

This dataset defines zoning boundaries and provides land use information for the city.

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
  "action": "government.usgis_gis_montgomery_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limit (gis.montgomeryal.gov)

`government.usgis_gis_montgomery_top3.get` · `GET /services/HostedDatasets/City_Limit/MapServer/0/query` · passed 3/3 live tests, ~782 ms

This dataset represents the official boundary of the City of Montgomery, Alabama.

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
  "action": "government.usgis_gis_montgomery_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.montgomeryal.gov.

