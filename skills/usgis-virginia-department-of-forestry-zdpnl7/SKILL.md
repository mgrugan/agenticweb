# Virginia Department of Forestry

Public records and map data published by Virginia Department of Forestry in the United States: 1 InvasiveSurveys SubmitView Features, Beech Leaf Disease County Map WFL1, Washington County Supporting Data.

- **Category:** government
- **Website:** https://services1.arcgis.com/zdPnl7ASQIo6PX54/arcgis/rest/services
- **API:** https://services1.arcgis.com/zdPnl7ASQIo6PX54/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Virginia Department of Forestry

`government.usgis_virginia_depar_services.list` · `GET /services` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_virginia_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 1 InvasiveSurveys SubmitView Features (Virginia Department of Forestry)

`government.usgis_virginia_depar_top1.get` · `GET /services/_1__InvasiveSurveys_SubmitView_Features/FeatureServer/3/query` · passed 3/3 live tests, ~242 ms

Public submit view used by Survey123 for collecting new observation/treatment responses.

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
  "action": "government.usgis_virginia_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Beech Leaf Disease County Map WFL1 (Virginia Department of Forestry)

`government.usgis_virginia_depar_top2.get` · `GET /services/Beech_Leaf_Disease_County_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~182 ms

Virginia Counties Confirmed with Beech Leaf Disease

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
  "action": "government.usgis_virginia_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Virginia Department of Forestry

`government.usgis_virginia_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~163 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"_1__InvasiveSurveys_SubmitView_Features"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_virginia_depar_rows.get",
  "inputs": {
    "service": "_1__InvasiveSurveys_SubmitView_Features",
    "layer": 3,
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

- `/services/Washington_County_Supporting_Data/FeatureServer/0/query`: failed live test: site returned an error

