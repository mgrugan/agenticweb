# Town of Grand Chute

Public records and map data published by Town of Grand Chute in the United States: Functional Class, Water Main Leak Detection Data, WaterLeakDetection.

- **Category:** government
- **Website:** https://services8.arcgis.com/deR2GmCznCnyAVvu/arcgis/rest/services
- **API:** https://services8.arcgis.com/deR2GmCznCnyAVvu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Grand Chute

`government.usgis_town_of_grand_services.list` · `GET /services` · passed 3/3 live tests, ~497 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_grand_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Functional Class (Town of Grand Chute)

`government.usgis_town_of_grand_top1.get` · `GET /services/Functional_Class/FeatureServer/0/query` · passed 3/3 live tests, ~152 ms

This data is meant to be used for the Town of Grand Chute comprhensive plan. This data is for reference purposes only.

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
  "action": "government.usgis_town_of_grand_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Main Leak Detection Data (Town of Grand Chute)

`government.usgis_town_of_grand_top2.get` · `GET /services/Water_Main_Leak_Detection_Data/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Water leak detection data to track historical data for leaks throughout the Town of Grand Chute.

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
  "action": "government.usgis_town_of_grand_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WaterLeakDetection (Town of Grand Chute)

`government.usgis_town_of_grand_top3.get` · `GET /services/WaterLeakDetection/FeatureServer/0/query` · passed 3/3 live tests, ~173 ms

Water utility for main leak detection.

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
  "action": "government.usgis_town_of_grand_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Grand Chute

`government.usgis_town_of_grand_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Functional_Class"` |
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
  "action": "government.usgis_town_of_grand_rows.get",
  "inputs": {
    "service": "Functional_Class",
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

