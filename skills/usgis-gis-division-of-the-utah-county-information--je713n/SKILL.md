# GIS Division of the Utah County Information Systems Department

Public records and map data published by GIS Division of the Utah County Information Systems Department in the United States: Schools RegEd, Bus Stops, IneligibleZones.

- **Category:** government
- **Website:** https://services2.arcgis.com/jE713NegKgI3j2Kj/arcgis/rest/services
- **API:** https://services2.arcgis.com/jE713NegKgI3j2Kj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by GIS Division of the Utah County Infor…

`government.usgis_gis_division_o_services.list` · `GET /services` · passed 3/3 live tests, ~234 ms

List the map data services published by GIS Division of the Utah County Information Systems Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_division_o_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Schools RegEd (GIS Division of the Utah County Information Systems Department)

`government.usgis_gis_division_o_top1.get` · `GET /services/Schools_RegEd/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

Schools RegEd, published by GIS Division of the Utah County Information Systems Department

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
  "action": "government.usgis_gis_division_o_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bus Stops (GIS Division of the Utah County Information Systems Department)

`government.usgis_gis_division_o_top2.get` · `GET /services/Bus_Stops/FeatureServer/45/query` · passed 3/3 live tests, ~138 ms

Bus Stops, published by GIS Division of the Utah County Information Systems Department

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
  "action": "government.usgis_gis_division_o_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IneligibleZones (GIS Division of the Utah County Information Systems Department)

`government.usgis_gis_division_o_top3.get` · `GET /services/IneligibleZones/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

Ineligible Zones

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
  "action": "government.usgis_gis_division_o_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by GIS Division of the Utah County Inf…

`government.usgis_gis_division_o_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~53 ms

Get rows from any data layer published by GIS Division of the Utah County Information Systems Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Schools_RegEd"` |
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
  "action": "government.usgis_gis_division_o_rows.get",
  "inputs": {
    "service": "Schools_RegEd",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

