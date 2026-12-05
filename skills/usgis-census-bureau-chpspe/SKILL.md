# Census Bureau

Public records and map data published by Census Bureau in the United States: Delaware Downtown Development District, Master Lights ON Installations Layer, Light Installations Master.

- **Category:** government
- **Website:** https://services3.arcgis.com/cHPSPEqFcld0MKDx/arcgis/rest/services
- **API:** https://services3.arcgis.com/cHPSPEqFcld0MKDx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Census Bureau

`government.usgis_census_bureau_services.list` · `GET /services` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_census_bureau_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Delaware Downtown Development District (Census Bureau)

`government.usgis_census_bureau_top1.get` · `GET /services/Delaware_Downtown_Development_District/FeatureServer/50/query` · passed 3/3 live tests, ~122 ms

de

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
  "action": "government.usgis_census_bureau_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Master Lights ON Installations Layer (Census Bureau)

`government.usgis_census_bureau_top2.get` · `GET /services/Master_Lights_ON_Installations_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Master Lights-ON Installations Layer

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
  "action": "government.usgis_census_bureau_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Light Installations Master (Census Bureau)

`government.usgis_census_bureau_top3.get` · `GET /services/Light_Installations_Master/FeatureServer/17/query` · passed 3/3 live tests, ~128 ms

All light installations completed through the HELP Initiative's Public Safety-ON program in the state of Delaware.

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
  "action": "government.usgis_census_bureau_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Census Bureau

`government.usgis_census_bureau_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Delaware_Downtown_Development_District"` |
| `layer` | yes | integer | `50` |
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
  "action": "government.usgis_census_bureau_rows.get",
  "inputs": {
    "service": "Delaware_Downtown_Development_District",
    "layer": 50,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

