# City of Colville Office of Building and Planning

Public records and map data published by City of Colville Office of Building and Planning in the United States: Urban Growth Boundary, Airport Zoning Overlay.

- **Category:** government
- **Website:** https://services2.arcgis.com/ucbvac2Huf0fbL3D/arcgis/rest/services
- **API:** https://services2.arcgis.com/ucbvac2Huf0fbL3D/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Colville Office of Building a…

`government.usgis_city_of_colvil_services.list` · `GET /services` · passed 3/3 live tests, ~356 ms

List the map data services published by City of Colville Office of Building and Planning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_colvil_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Urban Growth Boundary (City of Colville Office of Building and Planning)

`government.usgis_city_of_colvil_top1.get` · `GET /services/City_of_Colville_UGA/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Colville UGA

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
  "action": "government.usgis_city_of_colvil_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Airport Zoning Overlay (City of Colville Office of Building and Planning)

`government.usgis_city_of_colvil_top2.get` · `GET /services/AirportOverlay_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Airport Overlay - Zoning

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
  "action": "government.usgis_city_of_colvil_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Colville Office of Building…

`government.usgis_city_of_colvil_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by City of Colville Office of Building and Planning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_of_Colville_UGA"` |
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
  "action": "government.usgis_city_of_colvil_rows.get",
  "inputs": {
    "service": "City_of_Colville_UGA",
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

