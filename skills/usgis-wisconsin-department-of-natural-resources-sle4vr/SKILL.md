# Wisconsin Department of Natural Resources

Public records and map data published by Wisconsin Department of Natural Resources in the United States: MPS School Information Compendium Holistic Scores, Statewide Highway Corridor Prioritization Indicators, SSM CoordinatedTransitPlan gdb.

- **Category:** government
- **Website:** https://services.arcgis.com/sLe4VrKqV1JxToKz/arcgis/rest/services
- **API:** https://services.arcgis.com/sLe4VrKqV1JxToKz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Department of Natural Resou…

`government.usgis_wisconsin_depa_services.list` · `GET /services` · passed 3/3 live tests, ~1938 ms

List the map data services published by Wisconsin Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wisconsin_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MPS School Information Compendium Holistic Scores (Wisconsin Department of Na…

`government.usgis_wisconsin_depa_top1.get` · `GET /services/MPS_School_Information_Compendium_Holistic_Scores/FeatureServer/13/query` · passed 3/3 live tests, ~193 ms

MPS School Information with Holistic Score columns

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
  "action": "government.usgis_wisconsin_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Statewide Highway Corridor Prioritization Indicators (Wisconsin Department of…

`government.usgis_wisconsin_depa_top2.get` · `GET /services/Statewide_Highway_Corridor_Prioritization_Indicators/FeatureServer/1/query` · passed 3/3 live tests, ~232 ms

Layers for Statewide Highway Corridor Prioritization Indicators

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
  "action": "government.usgis_wisconsin_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wisconsin Department of Natural Res…

`government.usgis_wisconsin_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~63 ms

Get rows from any data layer published by Wisconsin Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MPS_School_Information_Compendium_Holistic_Scores"` |
| `layer` | yes | integer | `13` |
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
  "action": "government.usgis_wisconsin_depa_rows.get",
  "inputs": {
    "service": "MPS_School_Information_Compendium_Holistic_Scores",
    "layer": 13,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/SSM_CoordinatedTransitPlan_gdb/FeatureServer/0/query`: failed live test: site returned an error

