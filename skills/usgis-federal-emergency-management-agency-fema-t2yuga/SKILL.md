# Federal Emergency Management Agency (FEMA)

Public records and map data published by Federal Emergency Management Agency (FEMA) in the United States: Flood Zone Drilldown, evac zone app, School Attendance Zones Proposed.

- **Category:** government
- **Website:** https://services1.arcgis.com/t2yugAJW83eUIFui/arcgis/rest/services
- **API:** https://services1.arcgis.com/t2yugAJW83eUIFui/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Flood Zone Drilldown (Federal Emergency Management Agency (FEMA))

`government.usgis_federal_emerge_top1.get` · `GET /services/Flood_Zone_Drilldown/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Flood Zone Drilldown layer used for the Flood Zone Viewer Application.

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
  "action": "government.usgis_federal_emerge_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Evac zone app (Federal Emergency Management Agency (FEMA))

`government.usgis_federal_emerge_top2.get` · `GET /services/evac_zone_app/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

This layer depicts the hurricane evacuation zones for St. Johns County, Florida. It is used for the My Evacuation Zone Locator application.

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
  "action": "government.usgis_federal_emerge_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School Attendance Zones Proposed (Federal Emergency Management Agency (FEMA))

`government.usgis_federal_emerge_top3.get` · `GET /services/School_Attendance_Zones_Proposed/FeatureServer/6/query` · passed 3/3 live tests, ~116 ms

School Attendance Zones Proposed, published by Federal Emergency Management Agency (FEMA)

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
  "action": "government.usgis_federal_emerge_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Federal Emergency Management Agency…

`government.usgis_federal_emerge_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~100 ms

Get rows from any data layer published by Federal Emergency Management Agency (FEMA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Flood_Zone_Drilldown"` |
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
  "action": "government.usgis_federal_emerge_rows.get",
  "inputs": {
    "service": "Flood_Zone_Drilldown",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape

