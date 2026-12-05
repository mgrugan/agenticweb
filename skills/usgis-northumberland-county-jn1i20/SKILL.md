# Northumberland County

Public records and map data published by Northumberland County in the United States: CONSTRUCTION STATUS, BSN Layers, Streetlights 2025 public.

- **Category:** government
- **Website:** https://services6.arcgis.com/jn1I20RxqyRF1ljA/arcgis/rest/services
- **API:** https://services6.arcgis.com/jn1I20RxqyRF1ljA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Northumberland County

`government.usgis_northumberland_services.list` · `GET /services` · passed 3/3 live tests, ~235 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_northumberland_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CONSTRUCTION STATUS (Northumberland County)

`government.usgis_northumberland_top1.get` · `GET /services/CONSTRUCTION_STATUS/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Broadband Interactive Map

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
  "action": "government.usgis_northumberland_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BSN Layers (Northumberland County)

`government.usgis_northumberland_top2.get` · `GET /services/BSN_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

BSN Mapping; Northumberland Child, Youth and Family Services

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
  "action": "government.usgis_northumberland_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Northumberland County

`government.usgis_northumberland_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CONSTRUCTION_STATUS"` |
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
  "action": "government.usgis_northumberland_rows.get",
  "inputs": {
    "service": "CONSTRUCTION_STATUS",
    "layer": 0,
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

- `/services/Streetlights_2025__public/FeatureServer/0/query`: failed live test: site returned an error

