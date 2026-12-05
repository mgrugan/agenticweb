# Collin County GIS & Elections Departments

Public records and map data published by Collin County GIS & Elections Departments in the United States: Roads Celina, Addresses, DentonCountyParcels.

- **Category:** government
- **Website:** https://services1.arcgis.com/x4nhme9V33KOzAfr/arcgis/rest/services
- **API:** https://services1.arcgis.com/x4nhme9V33KOzAfr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Collin County GIS & Elections Departm…

`government.usgis_collin_county_services.list` · `GET /services` · passed 3/3 live tests, ~196 ms

List the map data services published by Collin County GIS & Elections Departments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_collin_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roads Celina (Collin County GIS & Elections Departments)

`government.usgis_collin_county_top1.get` · `GET /services/Roads_2252019/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Roads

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
  "action": "government.usgis_collin_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Addresses (Collin County GIS & Elections Departments)

`government.usgis_collin_county_top2.get` · `GET /services/Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Addresses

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
  "action": "government.usgis_collin_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DentonCountyParcels (Collin County GIS & Elections Departments)

`government.usgis_collin_county_top3.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Denton County Parcels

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
  "action": "government.usgis_collin_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Collin County GIS & Elections Depar…

`government.usgis_collin_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~126 ms

Get rows from any data layer published by Collin County GIS & Elections Departments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Roads_2252019"` |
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
  "action": "government.usgis_collin_county_rows.get",
  "inputs": {
    "service": "Roads_2252019",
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

