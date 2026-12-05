# Mojave Water Agency

Public records and map data published by Mojave Water Agency in the United States: Agency Boundary, Groundwater Basins DWR Bulletin 118.

- **Category:** government
- **Website:** https://services1.arcgis.com/4tcbocQlEp9Gn9Vv/arcgis/rest/services
- **API:** https://services1.arcgis.com/4tcbocQlEp9Gn9Vv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mojave Water Agency

`government.usgis_mojave_water_a_services.list` · `GET /services` · passed 3/3 live tests, ~153 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mojave_water_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Agency Boundary (Mojave Water Agency)

`government.usgis_mojave_water_a_top1.get` · `GET /services/Agency_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

Regional Service Area of the Mojave Water Agency.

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
  "action": "government.usgis_mojave_water_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Groundwater Basins DWR Bulletin 118 (Mojave Water Agency)

`government.usgis_mojave_water_a_top2.get` · `GET /services/Groundwater_Basins_DWR_Bulletin_118/FeatureServer/0/query` · passed 3/3 live tests, ~136 ms

Groundwater basins and subbasins within MWA regional boundaries - a subset of California's Groundwater Bulletin 118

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
  "action": "government.usgis_mojave_water_a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mojave Water Agency

`government.usgis_mojave_water_a_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~599 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Agency_Boundary"` |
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
  "action": "government.usgis_mojave_water_a_rows.get",
  "inputs": {
    "service": "Agency_Boundary",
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

