# Des Moines Area Regional GIS Partnership

Public records and map data published by Des Moines Area Regional GIS Partnership in the United States: Building Footprints, Fire Station Facility, Location Facility.

- **Category:** government
- **Website:** https://services.arcgis.com/HT7H9QGiZQoRJDpJ/arcgis/rest/services
- **API:** https://services.arcgis.com/HT7H9QGiZQoRJDpJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Des Moines Area Regional GIS Partnership

`government.usgis_des_moines_are_services.list` · `GET /services` · passed 3/3 live tests, ~296 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_des_moines_are_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Building Footprints (Des Moines Area Regional GIS Partnership)

`government.usgis_des_moines_are_top1.get` · `GET /services/Building_Footprints_view/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Planimetric Building Footprint features. Maintenance of the data includes heads-up digitizing using the orthophoto images.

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
  "action": "government.usgis_des_moines_are_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Station Facility (Des Moines Area Regional GIS Partnership)

`government.usgis_des_moines_are_top2.get` · `GET /services/Fire_Station_Facility_view/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Fire Station Facility, published by Des Moines Area Regional GIS Partnership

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
  "action": "government.usgis_des_moines_are_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Location Facility (Des Moines Area Regional GIS Partnership)

`government.usgis_des_moines_are_top3.get` · `GET /services/Location_Facility_view/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Location Facility, published by Des Moines Area Regional GIS Partnership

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
  "action": "government.usgis_des_moines_are_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Des Moines Area Regional GIS Partne…

`government.usgis_des_moines_are_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~87 ms

Get rows from any data layer published by Des Moines Area Regional GIS Partnership

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Building_Footprints_view"` |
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
  "action": "government.usgis_des_moines_are_rows.get",
  "inputs": {
    "service": "Building_Footprints_view",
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

