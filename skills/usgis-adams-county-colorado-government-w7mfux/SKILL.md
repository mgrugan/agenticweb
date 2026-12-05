# Adams County Colorado Government

Public records and map data published by Adams County Colorado Government in the United States: Adams dashboard, Smoothed HRN, Systemic Analysis Unincorporated Adams County Scores.

- **Category:** government
- **Website:** https://services3.arcgis.com/w7MFuxAXjIfl3mAZ/arcgis/rest/services
- **API:** https://services3.arcgis.com/w7MFuxAXjIfl3mAZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Adams County Colorado Government

`government.usgis_adams_county_c_services.list` · `GET /services` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_adams_county_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Adams dashboard (Adams County Colorado Government)

`government.usgis_adams_county_c_top1.get` · `GET /services/Adams_dashboard/FeatureServer/221/query` · passed 3/3 live tests, ~153 ms

Related crash data, polygons layer are created for Countywide Comprehensive Safety Action Plan. This will be limited and used within the project group and the purpose of this is to present the CCSAP dashboard results.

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
  "action": "government.usgis_adams_county_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Smoothed HRN (Adams County Colorado Government)

`government.usgis_adams_county_c_top2.get` · `GET /services/Smoothed_HRN/FeatureServer/185/query` · passed 3/3 live tests, ~57 ms

Smoothed High Risk Network created for Countywide Comprehensive Safety Action Plan. This will be limited and used within the project group and the purpose of this is to help Michael Baker for the systemic analysis and show the HRN layers in safety dashboard.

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
  "action": "government.usgis_adams_county_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Systemic Analysis Unincorporated Adams County Scores (Adams County Colorado G…

`government.usgis_adams_county_c_top3.get` · `GET /services/Systemic_Analysis_Unincorporated_Adams_County_Scores/FeatureServer/159/query` · passed 3/3 live tests, ~103 ms

Related crash data, equity layer, Systemic Analysis layer, and agency boundaries created for Countywide Comprehensive Safety Action Plan. This will be limited and used within the project group and the purpose of this is to present the systemic analysis and equity analysis results.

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
  "action": "government.usgis_adams_county_c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Adams County Colorado Government

`government.usgis_adams_county_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Adams_dashboard"` |
| `layer` | yes | integer | `221` |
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
  "action": "government.usgis_adams_county_c_rows.get",
  "inputs": {
    "service": "Adams_dashboard",
    "layer": 221,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

