# City of Temecula GIS

Public records and map data published by City of Temecula GIS in the United States: City Boundary, Parcels.

- **Category:** government
- **Website:** https://gis.temeculaca.gov/arcgis/rest/services
- **API:** https://gis.temeculaca.gov/arcgis/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Temecula GIS

`government.usgis_gis_temeculaca_services.list` · `GET /services` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_temeculaca_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Boundary (City of Temecula GIS)

`government.usgis_gis_temeculaca_top1.get` · `GET /services/OpenData/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

City Boundary, published by City of Temecula GIS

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
  "action": "government.usgis_gis_temeculaca_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (City of Temecula GIS)

`government.usgis_gis_temeculaca_top2.get` · `GET /services/OpenData/MapServer/0/query` · passed 3/3 live tests, ~117 ms

Parcels, published by City of Temecula GIS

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
  "action": "government.usgis_gis_temeculaca_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Temecula GIS

`government.usgis_gis_temeculaca_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OpenData"` |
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
  "action": "government.usgis_gis_temeculaca_rows.get",
  "inputs": {
    "service": "OpenData",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.temeculaca.gov.

