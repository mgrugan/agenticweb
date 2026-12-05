# Wisconsin Department of Health Services

Public records and map data published by Wisconsin Department of Health Services in the United States: Wisconsin Historic Aerial Imagery Index, Survey Control Finder Database, Final 2024 NFR Map Data.

- **Category:** government
- **Website:** https://services.arcgis.com/HRPe58bUyBqyyiCt/arcgis/rest/services
- **API:** https://services.arcgis.com/HRPe58bUyBqyyiCt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Wisconsin Historic Aerial Imagery Index (Wisconsin Department of Health Servi…

`government.usgis_wisconsin_depa_top1.get` · `GET /services/Wisconsin_Historic_Aerial_Imagery/FeatureServer/0/query` · passed 3/3 live tests, ~141 ms

This dataset represents the approximate geographic centers and extents of individual digital aerial photographs for the State of Wisconsin. The points contain detailed image-level information that describe the characteristics of the imagery (date, scale, source, etc.)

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
  "action": "government.usgis_wisconsin_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Survey Control Finder Database (Wisconsin Department of Health Services)

`government.usgis_wisconsin_depa_top2.get` · `GET /services/Survey_Control_Finder_Database/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

This dataset represents aggregated PLSS and geodetic control data for Wisconsin, compiled from federal, state, and county sources.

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
  "action": "government.usgis_wisconsin_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Final 2024 NFR Map Data (Wisconsin Department of Health Services)

`government.usgis_wisconsin_depa_top3.get` · `GET /services/Draft_2_2024_NFR_Map_Data/FeatureServer/40/query` · passed 3/3 live tests, ~105 ms

Symbolized with a bivariate map of information environment -the number of media outlets and broadband access at the county level in the U.S. Created with 2021 Cartographic Boundary county boundaries.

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
  "action": "government.usgis_wisconsin_depa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wisconsin Department of Health Serv…

`government.usgis_wisconsin_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~110 ms

Get rows from any data layer published by Wisconsin Department of Health Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Wisconsin_Historic_Aerial_Imagery"` |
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
  "action": "government.usgis_wisconsin_depa_rows.get",
  "inputs": {
    "service": "Wisconsin_Historic_Aerial_Imagery",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services`: failed live test: response exceeds 1000000 bytes

