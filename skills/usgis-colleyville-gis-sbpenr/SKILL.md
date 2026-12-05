# Colleyville GIS

Public records and map data published by Colleyville GIS in the United States: Basemap, Zoning.

- **Category:** government
- **Website:** https://services3.arcgis.com/sBPeNRqI2rE8sfwz/arcgis/rest/services
- **API:** https://services3.arcgis.com/sBPeNRqI2rE8sfwz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Colleyville GIS

`government.usgis_colleyville_gi_services.list` · `GET /services` · passed 3/3 live tests, ~278 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_colleyville_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Basemap (Colleyville GIS)

`government.usgis_colleyville_gi_top1.get` · `GET /services/Basemap/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

City of Colleyville Data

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
  "action": "government.usgis_colleyville_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning (Colleyville GIS)

`government.usgis_colleyville_gi_top2.get` · `GET /services/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

This feature services is containing Future Land Use, Zoning and TIF District. The service is updated automatically thru python script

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
  "action": "government.usgis_colleyville_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Colleyville GIS

`government.usgis_colleyville_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~48 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Basemap"` |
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
  "action": "government.usgis_colleyville_gi_rows.get",
  "inputs": {
    "service": "Basemap",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

