# City of Boulder PW IR

Public records and map data published by City of Boulder PW IR in the United States: USAP TotalMetricsFCCAssess, SEMSWA AMT Triggers Map WFL1, WRW Working Susceptibility Map 2.

- **Category:** government
- **Website:** https://services9.arcgis.com/Xeekfgn1CiIqOToF/arcgis/rest/services
- **API:** https://services9.arcgis.com/Xeekfgn1CiIqOToF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Boulder PW IR

`government.usgis_city_of_boulde_services.list` · `GET /services` · passed 3/3 live tests, ~248 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_boulde_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### USAP TotalMetricsFCCAssess (City of Boulder PW IR)

`government.usgis_city_of_boulde_top1.get` · `GET /services/USAP_TotalMetricsFCCAssess/FeatureServer/15/query` · passed 3/3 live tests, ~89 ms

TotalMetricsUSAP Assessed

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
  "action": "government.usgis_city_of_boulde_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SEMSWA AMT Triggers Map WFL1 (City of Boulder PW IR)

`government.usgis_city_of_boulde_top2.get` · `GET /services/SEMSWA_AMT_Triggers_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

Adaptive Management Trigger SEMSWA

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
  "action": "government.usgis_city_of_boulde_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WRW Working Susceptibility Map 2 (City of Boulder PW IR)

`government.usgis_city_of_boulde_top3.get` · `GET /services/WRW_Working_Susceptibility_Map_2/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Draft WRW mapping November 2, 2022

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
  "action": "government.usgis_city_of_boulde_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Boulder PW IR

`government.usgis_city_of_boulde_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"USAP_TotalMetricsFCCAssess"` |
| `layer` | yes | integer | `15` |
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
  "action": "government.usgis_city_of_boulde_rows.get",
  "inputs": {
    "service": "USAP_TotalMetricsFCCAssess",
    "layer": 15,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

