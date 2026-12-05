# dweegis.nebraska.gov

Public records and map data published by dweegis.nebraska.gov in the United States: Nebraska Section and Sub-Section, DroughtMonitorGages, Drought Reservoir Storage.

- **Category:** government
- **Website:** https://dweegis.nebraska.gov/weegis/rest/services
- **API:** https://dweegis.nebraska.gov/weegis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by dweegis.nebraska.gov

`government.usgis_dweegis_nebras_services.list` · `GET /services` · passed 3/3 live tests, ~510 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dweegis_nebras_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Nebraska Section and Sub-Section (dweegis.nebraska.gov)

`government.usgis_dweegis_nebras_top1.get` · `GET /services/DWEEPLSS/FeatureServer/0/query` · passed 3/3 live tests, ~185 ms

Section and SubSection Layer for the State of Nebraska created by the Department of Water, Energy and Environment (DWEE).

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
  "action": "government.usgis_dweegis_nebras_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DroughtMonitorGages (dweegis.nebraska.gov)

`government.usgis_dweegis_nebras_top2.get` · `GET /services/DroughtMonitorGages/FeatureServer/0/query` · passed 3/3 live tests, ~2570 ms

DroughtMonitorGages featuer layer developed by the Nebraska Department of Water, Energy and Environment (DWEE).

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
  "action": "government.usgis_dweegis_nebras_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by dweegis.nebraska.gov

`government.usgis_dweegis_nebras_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~463 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DWEEPLSS"` |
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
  "action": "government.usgis_dweegis_nebras_rows.get",
  "inputs": {
    "service": "DWEEPLSS",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://dweegis.nebraska.gov.

## Not used

- `/services/Drought_Reservoir_Storage/FeatureServer/0/query`: failed live test: timeout

