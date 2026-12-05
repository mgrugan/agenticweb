# Food Bank Council of Michigan

Public records and map data published by Food Bank Council of Michigan in the United States: Michigan Counties by Food Bank Region, SMFB Gap Analysis 2022, Kalamzoo Pound Gap.

- **Category:** government
- **Website:** https://services2.arcgis.com/6Lv0D4YJVb4vr6VH/arcgis/rest/services
- **API:** https://services2.arcgis.com/6Lv0D4YJVb4vr6VH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Food Bank Council of Michigan

`government.usgis_food_bank_coun_services.list` · `GET /services` · passed 3/3 live tests, ~507 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_food_bank_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Michigan Counties by Food Bank Region (Food Bank Council of Michigan)

`government.usgis_food_bank_coun_top1.get` · `GET /services/Michigan_Counties/FeatureServer/1/query` · passed 3/3 live tests, ~188 ms

Michigan County Boundaries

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
  "action": "government.usgis_food_bank_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SMFB Gap Analysis 2022 (Food Bank Council of Michigan)

`government.usgis_food_bank_coun_top2.get` · `GET /services/SMFB_Gap_Analysis_2022/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

SMFB Gap Analysis - 2022. The Gap Analysis is designed to help understand the where needs remain after food distrubition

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
  "action": "government.usgis_food_bank_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Kalamzoo Pound Gap (Food Bank Council of Michigan)

`government.usgis_food_bank_coun_top3.get` · `GET /services/Kalamzoo_Pound_Gap/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

Modified sutitability analysis using a series of several layers around analysis to determine how the level of food in pounds is meeting the needs of the food insecure.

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
  "action": "government.usgis_food_bank_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Food Bank Council of Michigan

`government.usgis_food_bank_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Michigan_Counties"` |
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
  "action": "government.usgis_food_bank_coun_rows.get",
  "inputs": {
    "service": "Michigan_Counties",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

