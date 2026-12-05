# EVHS and Bartow County GIS

Public records and map data published by EVHS and Bartow County GIS in the United States: BattleofAllatoonaPass, HistoricRR, NativeAmericanFeatures.

- **Category:** government
- **Website:** https://services8.arcgis.com/3QuY14XixnaLNBmr/arcgis/rest/services
- **API:** https://services8.arcgis.com/3QuY14XixnaLNBmr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by EVHS and Bartow County GIS

`government.usgis_evhs_and_barto_services.list` · `GET /services` · passed 3/3 live tests, ~205 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_evhs_and_barto_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BattleofAllatoonaPass (EVHS and Bartow County GIS)

`government.usgis_evhs_and_barto_top1.get` · `GET /services/BattleofAllatoonaPass/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

On October 5, 1864 Confederate forces under the command of General Samuel French attacked Union Major General Corse's positions at Allatoona Pass. The objective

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
  "action": "government.usgis_evhs_and_barto_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HistoricRR (EVHS and Bartow County GIS)

`government.usgis_evhs_and_barto_top2.get` · `GET /services/HistoricRR/FeatureServer/0/query` · passed 3/3 live tests, ~141 ms

Map Package for Josh Shapiro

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
  "action": "government.usgis_evhs_and_barto_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NativeAmericanFeatures (EVHS and Bartow County GIS)

`government.usgis_evhs_and_barto_top3.get` · `GET /services/NativeAmericanFeatures/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

This map shows Native American Features in Bartow County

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
  "action": "government.usgis_evhs_and_barto_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by EVHS and Bartow County GIS

`government.usgis_evhs_and_barto_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BattleofAllatoonaPass"` |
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
  "action": "government.usgis_evhs_and_barto_rows.get",
  "inputs": {
    "service": "BattleofAllatoonaPass",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

