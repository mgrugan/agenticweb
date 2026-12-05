# Wake County GIS

Public records and map data published by Wake County GIS in the United States: Parks in Wake County, USGS Blue Line Streams, Flood Prone Soils.

- **Category:** government
- **Website:** https://services1.arcgis.com/a7CWfuGP5ZnLYE7I/arcgis/rest/services
- **API:** https://services1.arcgis.com/a7CWfuGP5ZnLYE7I/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wake County GIS

`government.usgis_wake_county_gi_services.list` · `GET /services` · passed 3/3 live tests, ~361 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wake_county_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parks in Wake County (Wake County GIS)

`government.usgis_wake_county_gi_top1.get` · `GET /services/Wake_Parks_Public/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Parks in Wake County, NC with amenities.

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
  "action": "government.usgis_wake_county_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### USGS Blue Line Streams (Wake County GIS)

`government.usgis_wake_county_gi_top2.get` · `GET /services/USGSBlueLineStreams/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

USGS Blue Line Streams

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
  "action": "government.usgis_wake_county_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Flood Prone Soils (Wake County GIS)

`government.usgis_wake_county_gi_top3.get` · `GET /services/FloodProneSoils/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

Flood Prone Soils in Wake County, NC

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
  "action": "government.usgis_wake_county_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wake County GIS

`government.usgis_wake_county_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Wake_Parks_Public"` |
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
  "action": "government.usgis_wake_county_gi_rows.get",
  "inputs": {
    "service": "Wake_Parks_Public",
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

