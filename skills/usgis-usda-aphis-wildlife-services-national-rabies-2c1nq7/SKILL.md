# USDA APHIS Wildlife Services National Rabies Management Program

Public records and map data published by USDA APHIS Wildlife Services National Rabies Management Program in the United States: VS RHDV2 USCounties CaseCount 2020 2021 feature layer View2, VS RHDV2 Counties Case Count Feature Layer, VS NWS StoryMap EMRS Feature Layer.

- **Category:** government
- **Website:** https://services7.arcgis.com/2C1NQ7u6M6SXoa8p/arcgis/rest/services
- **API:** https://services7.arcgis.com/2C1NQ7u6M6SXoa8p/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USDA APHIS Wildlife Services National…

`government.usgis_usda_aphis_wil_services.list` · `GET /services` · passed 3/3 live tests, ~254 ms

List the map data services published by USDA APHIS Wildlife Services National Rabies Management Program

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usda_aphis_wil_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VS RHDV2 USCounties CaseCount 2020 2021 feature layer View2 (USDA APHIS Wildl…

`government.usgis_usda_aphis_wil_top1.get` · `GET /services/RHDV2_USCounties_CaseCount_2020_2021_View2/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

RHDV2 domestic and wild cases by county starting in March 2020. Feral domestic cases are included in the wild case count.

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
  "action": "government.usgis_usda_aphis_wil_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VS RHDV2 Counties Case Count Feature Layer (USDA APHIS Wildlife Services Nati…

`government.usgis_usda_aphis_wil_top2.get` · `GET /services/RHDV2_USCounties_CaseCount_2020_2023/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

RHDV2 domestic, wild, and feral cases by county starting in March 2020.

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
  "action": "government.usgis_usda_aphis_wil_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VS NWS StoryMap EMRS Feature Layer (USDA APHIS Wildlife Services National Rab…

`government.usgis_usda_aphis_wil_top3.get` · `GET /services/NWS_StoryMap_EMRS/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Feature Layer for USDA NWS Story Map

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
  "action": "government.usgis_usda_aphis_wil_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USDA APHIS Wildlife Services Nation…

`government.usgis_usda_aphis_wil_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

Get rows from any data layer published by USDA APHIS Wildlife Services National Rabies Management Program

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RHDV2_USCounties_CaseCount_2020_2021_View2"` |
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
  "action": "government.usgis_usda_aphis_wil_rows.get",
  "inputs": {
    "service": "RHDV2_USCounties_CaseCount_2020_2021_View2",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

