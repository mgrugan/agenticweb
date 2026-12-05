# gis.fortlauderdale.gov

Public records and map data published by gis.fortlauderdale.gov in the United States: Hurricane Evacuation Zones, Code Compliance Areas, Special Entertainment Districts.

- **Category:** government
- **Website:** https://gis.fortlauderdale.gov/server/rest/services
- **API:** https://gis.fortlauderdale.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.fortlauderdale.gov

`government.usgis_gis_fortlauder_services.list` · `GET /services` · passed 3/3 live tests, ~420 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_fortlauder_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hurricane Evacuation Zones (gis.fortlauderdale.gov)

`government.usgis_gis_fortlauder_top1.get` · `GET /services/HurricaneEvacuationZone/FeatureServer/0/query` · passed 3/3 live tests, ~176 ms

Hurricane evacuation zones denote different areas that may be impacted by a hurricane or storm event; used during emergencies.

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
  "action": "government.usgis_gis_fortlauder_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Code Compliance Areas (gis.fortlauderdale.gov)

`government.usgis_gis_fortlauder_top2.get` · `GET /services/CodeComplianceArea/FeatureServer/0/query` · passed 3/3 live tests, ~3205 ms

Custom - areas assigned to the City's Code Compliance enforcement officers for inspections and enforcements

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
  "action": "government.usgis_gis_fortlauder_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Special Entertainment Districts (gis.fortlauderdale.gov)

`government.usgis_gis_fortlauder_top3.get` · `GET /services/spEntertainmentDistrict/FeatureServer/0/query` · passed 3/3 live tests, ~3986 ms

Custom - Section 5-51 of the City of Fort Lauderdale's Unified Land Development Regulations loosely defines Special Entertainment Districts as areas designated by the City Administration and City Commission with regulations to encourage and promote the development of cultural, economic, and educati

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
  "action": "government.usgis_gis_fortlauder_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.fortlauderdale.gov

`government.usgis_gis_fortlauder_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~169 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HurricaneEvacuationZone"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_gis_fortlauder_rows.get",
  "inputs": {
    "service": "HurricaneEvacuationZone",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.fortlauderdale.gov.

