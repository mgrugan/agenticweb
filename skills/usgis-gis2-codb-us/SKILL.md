# The City of Daytona Beach - Pratima Strong

Public records and map data published by The City of Daytona Beach - Pratima Strong in the United States: Airport Flight Zone, Intersections, Code Enforcement Zones.

- **Category:** government
- **Website:** https://gis2.codb.us/arcgis/rest/services
- **API:** https://gis2.codb.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The City of Daytona Beach - Pratima S…

`government.usgis_gis2_codb_us_services.list` · `GET /services` · passed 3/3 live tests, ~72 ms

List the map data services published by The City of Daytona Beach - Pratima Strong

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis2_codb_us_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Airport Flight Zone (The City of Daytona Beach - Pratima Strong)

`government.usgis_gis2_codb_us_top1.get` · `GET /services/BaseFeatures/ReferenceData/MapServer/1/query` · passed 3/3 live tests, ~108 ms

Airport Flight Zones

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
  "action": "government.usgis_gis2_codb_us_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Intersections (The City of Daytona Beach - Pratima Strong)

`government.usgis_gis2_codb_us_top2.get` · `GET /services/BaseFeatures/CityScaleBaseData/MapServer/0/query` · passed 3/3 live tests, ~94 ms

Intersections, published by The City of Daytona Beach - Pratima Strong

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
  "action": "government.usgis_gis2_codb_us_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Code Enforcement Zones (The City of Daytona Beach - Pratima Strong)

`government.usgis_gis2_codb_us_top3.get` · `GET /services/DepartmentDivision/CodeEnforcement/MapServer/1/query` · passed 3/3 live tests, ~94 ms

Code Enforcement Zones, published by The City of Daytona Beach - Pratima Strong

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
  "action": "government.usgis_gis2_codb_us_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis2.codb.us.

