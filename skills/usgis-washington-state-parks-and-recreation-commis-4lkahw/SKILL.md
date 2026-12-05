# Washington State Parks and Recreation Commission GIS

Public records and map data published by Washington State Parks and Recreation Commission GIS in the United States: PARKS - Park Boundaries, State Mask, PARKS - ADA Information Points.

- **Category:** government
- **Website:** https://services5.arcgis.com/4LKAHwqnBooVDUlX/arcgis/rest/services
- **API:** https://services5.arcgis.com/4LKAHwqnBooVDUlX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington State Parks and Recreation…

`government.usgis_washington_sta_services.list` · `GET /services` · passed 3/3 live tests, ~520 ms

List the map data services published by Washington State Parks and Recreation Commission GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PARKS - Park Boundaries (Washington State Parks and Recreation Commission GIS)

`government.usgis_washington_sta_top1.get` · `GET /services/ParkBoundaries/FeatureServer/2/query` · passed 3/3 live tests, ~103 ms

Boundaries of Washington State Parks and properties managed by WA State Parks. Last updated June 1, 2026. Maintained by Washington State Parks (Washington State Parks and Recreation Commission) GIS Program.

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
  "action": "government.usgis_washington_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PARKS - ADA Information Points (Washington State Parks and Recreation Commiss…

`government.usgis_washington_sta_top3.get` · `GET /services/ADA_Information_Points/FeatureServer/0/query` · passed 3/3 live tests, ~688 ms

Points that hold information relating to the ADA (Americans with Disabilities Act)-related recreational features available at Washington State Parks. This layer is used in the web application "ADA Accessible Features Finder".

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
  "action": "government.usgis_washington_sta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Washington State Parks and Recreati…

`government.usgis_washington_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Washington State Parks and Recreation Commission GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ParkBoundaries"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_washington_sta_rows.get",
  "inputs": {
    "service": "ParkBoundaries",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/State_Mask/FeatureServer/0/query`: failed live test: site returned an error

