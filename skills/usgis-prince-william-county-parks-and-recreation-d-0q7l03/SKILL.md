# Prince William County Parks and Recreation Department

Public records and map data published by Prince William County Parks and Recreation Department in the United States: PWC Park Finder Layers, Modified Districts, Public Police Facilities View.

- **Category:** government
- **Website:** https://services2.arcgis.com/0Q7l03Ls62VG0fy4/arcgis/rest/services
- **API:** https://services2.arcgis.com/0Q7l03Ls62VG0fy4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Prince William County Parks and Recre…

`government.usgis_prince_william_services.list` · `GET /services` · passed 3/3 live tests, ~1658 ms

List the map data services published by Prince William County Parks and Recreation Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_prince_william_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PWC Park Finder Layers (Prince William County Parks and Recreation Department)

`government.usgis_prince_william_top1.get` · `GET /services/ParkFinderLayers/FeatureServer/23/query` · passed 3/3 live tests, ~116 ms

County park amenity layers for use with the DPRT Park Finder Application.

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
  "action": "government.usgis_prince_william_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Modified Districts (Prince William County Parks and Recreation Department)

`government.usgis_prince_william_top2.get` · `GET /services/Modified_Districts/FeatureServer/2/query` · passed 3/3 live tests, ~108 ms

Modified Police Districts to reflect the changes to MP incorporating General Ridge Golf Course and Signal Hill Park. Modified 8/12/2019.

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
  "action": "government.usgis_prince_william_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Prince William County Parks and Rec…

`government.usgis_prince_william_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Prince William County Parks and Recreation Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ParkFinderLayers"` |
| `layer` | yes | integer | `23` |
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
  "action": "government.usgis_prince_william_rows.get",
  "inputs": {
    "service": "ParkFinderLayers",
    "layer": 23,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Public_Police_Facilities_View/FeatureServer/0/query`: failed live test: site returned an error

