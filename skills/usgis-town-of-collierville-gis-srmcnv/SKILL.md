# Town of Collierville GIS

Public records and map data published by Town of Collierville GIS in the United States: PendingDevelopment 2020, Town of Collierville - Boundary, HistoricPropertySurvey - Retired.

- **Category:** government
- **Website:** https://services1.arcgis.com/sRmcNvrTVX9Y0AgX/arcgis/rest/services
- **API:** https://services1.arcgis.com/sRmcNvrTVX9Y0AgX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Collierville GIS

`government.usgis_town_of_collie_services.list` · `GET /services` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_collie_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PendingDevelopment 2020 (Town of Collierville GIS)

`government.usgis_town_of_collie_top1.get` · `GET /services/PendingDevelopment_2020/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

Private sector development applications that are either pending or under active construction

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
  "action": "government.usgis_town_of_collie_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Town of Collierville - Boundary (Town of Collierville GIS)

`government.usgis_town_of_collie_top2.get` · `GET /services/ColliervilleCommunity_2019/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Municipal boundary for the Town of Collierville, TN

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
  "action": "government.usgis_town_of_collie_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Collierville GIS

`government.usgis_town_of_collie_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PendingDevelopment_2020"` |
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
  "action": "government.usgis_town_of_collie_rows.get",
  "inputs": {
    "service": "PendingDevelopment_2020",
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

## Not used

- `/services/HistoricPropertySurvey/FeatureServer/0/query`: failed live test: site returned an error

