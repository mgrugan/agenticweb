# Nashua Regional Planning Commission GIS Program

Public records and map data published by Nashua Regional Planning Commission GIS Program in the United States: NRPC Open Data - All Communities, Baboosic Greenway, PelhamTrailsForPublishing.

- **Category:** government
- **Website:** https://services6.arcgis.com/2ZriDy2NFXltCIFR/arcgis/rest/services
- **API:** https://services6.arcgis.com/2ZriDy2NFXltCIFR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nashua Regional Planning Commission G…

`government.usgis_nashua_regiona_services.list` · `GET /services` · passed 3/3 live tests, ~142 ms

List the map data services published by Nashua Regional Planning Commission GIS Program

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nashua_regiona_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NRPC Open Data - All Communities (Nashua Regional Planning Commission GIS Pro…

`government.usgis_nashua_regiona_top1.get` · `GET /services/NRPCOpenData/FeatureServer/1/query` · passed 3/3 live tests, ~94 ms

NRPC Open Data, a project of the Nashua Regional Planning Commission GIS Group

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
  "action": "government.usgis_nashua_regiona_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PelhamTrailsForPublishing (Nashua Regional Planning Commission GIS Program)

`government.usgis_nashua_regiona_top3.get` · `GET /services/PelhamTrailsForPublishing/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Pelham Trails and Trail Features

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
  "action": "government.usgis_nashua_regiona_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Nashua Regional Planning Commission…

`government.usgis_nashua_regiona_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by Nashua Regional Planning Commission GIS Program

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NRPCOpenData"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_nashua_regiona_rows.get",
  "inputs": {
    "service": "NRPCOpenData",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/Baboosic_Greenway/FeatureServer/0/query`: failed live test: site returned an error

