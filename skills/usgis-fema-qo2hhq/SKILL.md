# FEMA

Public records and map data published by FEMA in the United States: COVID19 ZIPCode, SewerMains, SelectedCounties Merge.

- **Category:** government
- **Website:** https://services1.arcgis.com/Qo2HHQp8vgPs2wg3/arcgis/rest/services
- **API:** https://services1.arcgis.com/Qo2HHQp8vgPs2wg3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA

`government.usgis_fema_qo2hhq_services.list` · `GET /services` · passed 3/3 live tests, ~736 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fema_qo2hhq_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COVID19 ZIPCode (FEMA)

`government.usgis_fema_qo2hhq_top1.get` · `GET /services/COVID19_by_ZIP_Updated/FeatureServer/3/query` · passed 3/3 live tests, ~233 ms

For Dashboard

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
  "action": "government.usgis_fema_qo2hhq_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SewerMains (FEMA)

`government.usgis_fema_qo2hhq_top2.get` · `GET /services/SewerMains/FeatureServer/2/query` · passed 3/3 live tests, ~345 ms

Sewer line locations, depths, and other data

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
  "action": "government.usgis_fema_qo2hhq_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by FEMA

`government.usgis_fema_qo2hhq_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~85 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COVID19_by_ZIP_Updated"` |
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
  "action": "government.usgis_fema_qo2hhq_rows.get",
  "inputs": {
    "service": "COVID19_by_ZIP_Updated",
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

- `/services/SelectedCounties_Merge/FeatureServer/7/query`: failed live test: site returned an error

