# Nebraska Department of Natural Resources (NeDNR)

Public records and map data published by Nebraska Department of Natural Resources (NeDNR) in the United States: 2022 Nebraska Fires WFL1, Nebraska Game Refuge Boundary, Speed Test Update 010919.

- **Category:** government
- **Website:** https://services1.arcgis.com/Sj9eBhzWwOMzQCfI/arcgis/rest/services
- **API:** https://services1.arcgis.com/Sj9eBhzWwOMzQCfI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nebraska Department of Natural Resour…

`government.usgis_nebraska_depar_services.list` · `GET /services` · passed 3/3 live tests, ~126 ms

List the map data services published by Nebraska Department of Natural Resources (NeDNR)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nebraska_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2022 Nebraska Fires WFL1 (Nebraska Department of Natural Resources (NeDNR))

`government.usgis_nebraska_depar_top1.get` · `GET /services/2022_Nebraska_Fires_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~89 ms

Fires that started on April 22, 2022 that have been identified as of 0600 April 23, 2022. Was overwritten at 1030 am. This republish happened 6/1/2022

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
  "action": "government.usgis_nebraska_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Nebraska Game Refuge Boundary (Nebraska Department of Natural Resources (NeDNR))

`government.usgis_nebraska_depar_top2.get` · `GET /services/Nebraska_Game_Refuge_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

Game Refuge and Stream Bank boundary lines represented as polygon features.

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
  "action": "government.usgis_nebraska_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Speed Test Update 010919 (Nebraska Department of Natural Resources (NeDNR))

`government.usgis_nebraska_depar_top3.get` · `GET /services/Speed_Test_Update_010919/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

This layer represents the FCC Speed tests conducted between June and December 2018 in Nebraska. The data was provided to the GIO team by the Farm Bureau. GIO then used a script to convert the data from JSON to GEOJSON and only used data with latitude and longitude coordinates.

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
  "action": "government.usgis_nebraska_depar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Nebraska Department of Natural Reso…

`government.usgis_nebraska_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~51 ms

Get rows from any data layer published by Nebraska Department of Natural Resources (NeDNR)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2022_Nebraska_Fires_WFL1"` |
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
  "action": "government.usgis_nebraska_depar_rows.get",
  "inputs": {
    "service": "2022_Nebraska_Fires_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

