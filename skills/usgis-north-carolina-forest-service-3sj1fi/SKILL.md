# North Carolina Forest Service

Public records and map data published by North Carolina Forest Service in the United States: VAD Programs, GasStations, NSW River Basin Map DSWC Website.

- **Category:** government
- **Website:** https://services6.arcgis.com/3Sj1fiIDvQtFfbvg/arcgis/rest/services
- **API:** https://services6.arcgis.com/3Sj1fiIDvQtFfbvg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Carolina Forest Service

`government.usgis_north_carolina_services.list` · `GET /services` · passed 3/3 live tests, ~442 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_carolina_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VAD Programs (North Carolina Forest Service)

`government.usgis_north_carolina_top1.get` · `GET /services/VAD_Programs_Maps2022/FeatureServer/7/query` · passed 3/3 live tests, ~227 ms

To summarize VAD Programs in the state of NC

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
  "action": "government.usgis_north_carolina_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GasStations (North Carolina Forest Service)

`government.usgis_north_carolina_top2.get` · `GET /services/GasStations/FeatureServer/0/query` · passed 3/3 live tests, ~157 ms

This dataset was created by NCDA&CS to accurately display the locations of public and private Gas Stations in North Carolina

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
  "action": "government.usgis_north_carolina_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NSW River Basin Map DSWC Website (North Carolina Forest Service)

`government.usgis_north_carolina_top3.get` · `GET /services/NSW_River_Basin_Map_DSWC_Website/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Nutrient Sensitive Waters river basin map of NC.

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
  "action": "government.usgis_north_carolina_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North Carolina Forest Service

`government.usgis_north_carolina_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"VAD_Programs_Maps2022"` |
| `layer` | yes | integer | `7` |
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
  "action": "government.usgis_north_carolina_rows.get",
  "inputs": {
    "service": "VAD_Programs_Maps2022",
    "layer": 7,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

