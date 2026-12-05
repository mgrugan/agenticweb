# North Carolina Center for Geographic Information and Analysis

Public records and map data published by North Carolina Center for Geographic Information and Analysis in the United States: LSS COVID19 Public, EOP Public, Broadband GREAT 2022 WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/JvqluhO0W86g4m6C/arcgis/rest/services
- **API:** https://services1.arcgis.com/JvqluhO0W86g4m6C/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Carolina Center for Geographic …

`government.usgis_north_carolina_services.list` · `GET /services` · passed 3/3 live tests, ~195 ms

List the map data services published by North Carolina Center for Geographic Information and Analysis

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

### LSS COVID19 Public (North Carolina Center for Geographic Information and Anal…

`government.usgis_north_carolina_top1.get` · `GET /services/LSS_COVID19_Public/FeatureServer/0/query` · passed 3/3 live tests, ~180 ms

Septic soil test information for time period during COVID-19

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

### EOP Public (North Carolina Center for Geographic Information and Analysis)

`government.usgis_north_carolina_top2.get` · `GET /services/EOP_Public/FeatureServer/0/query` · passed 3/3 live tests, ~191 ms

EOP's in Jackson County, NC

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

### Broadband GREAT 2022 WFL1 (North Carolina Center for Geographic Information a…

`government.usgis_north_carolina_top3.get` · `GET /services/Broadband_GREAT_2022_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Broadband map created using layers sent from Tiffany Henry.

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

### Get rows from any data layer published by North Carolina Center for Geographi…

`government.usgis_north_carolina_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~108 ms

Get rows from any data layer published by North Carolina Center for Geographic Information and Analysis

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LSS_COVID19_Public"` |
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
  "action": "government.usgis_north_carolina_rows.get",
  "inputs": {
    "service": "LSS_COVID19_Public",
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

