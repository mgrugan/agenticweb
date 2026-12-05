# Crawford County Assessment

Public records and map data published by Crawford County Assessment in the United States: Tax Parcel Group Hosted - Property Search, Crawford County PA Tax Parcels - Open Data.

- **Category:** government
- **Website:** https://services1.arcgis.com/CcJI8wbz22fo71LO/arcgis/rest/services
- **API:** https://services1.arcgis.com/CcJI8wbz22fo71LO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Tax Parcel Group Hosted - Property Search (Crawford County Assessment)

`government.usgis_crawford_count_top1.get` · `GET /services/Tax_Parcel_Group_Hosted/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

Tax Parcel Group Hosted - Property Search, published by Crawford County Assessment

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
  "action": "government.usgis_crawford_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Crawford County PA Tax Parcels - Open Data (Crawford County Assessment)

`government.usgis_crawford_count_top2.get` · `GET /services/CivQuest_Core/FeatureServer/0/query` · passed 3/3 live tests, ~148 ms

Crawford County, Pennsylvania tax parcel boundaries with CAMA (computer aided mass apprasial) information. Tax parcels are an approximate location and are NOT survey quality. This is a feature service and data can change at anytime without notice.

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
  "action": "government.usgis_crawford_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Crawford County Assessment

`government.usgis_crawford_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Tax_Parcel_Group_Hosted"` |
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
  "action": "government.usgis_crawford_count_rows.get",
  "inputs": {
    "service": "Tax_Parcel_Group_Hosted",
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

- `/services`: failed live test: unstable response shape

