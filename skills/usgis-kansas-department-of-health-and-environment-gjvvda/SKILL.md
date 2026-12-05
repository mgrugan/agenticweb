# Kansas Department of Health and Environment

Public records and map data published by Kansas Department of Health and Environment in the United States: High Street Gilpin Data Request, CMAP TPAT Project Layer, primary components table.

- **Category:** government
- **Website:** https://services3.arcgis.com/gjVvdAtTsjMYfRZ8/arcgis/rest/services
- **API:** https://services3.arcgis.com/gjVvdAtTsjMYfRZ8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kansas Department of Health and Envir…

`government.usgis_kansas_departm_services.list` · `GET /services` · passed 3/3 live tests, ~296 ms

List the map data services published by Kansas Department of Health and Environment

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kansas_departm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### High Street Gilpin Data Request (Kansas Department of Health and Environment)

`government.usgis_kansas_departm_top1.get` · `GET /services/High_Street_Gilpin_Data_Request/FeatureServer/1/query` · passed 3/3 live tests, ~100 ms

High Street Gilpin Data Request file geodatabase contents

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
  "action": "government.usgis_kansas_departm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Primary components table (Kansas Department of Health and Environment)

`government.usgis_kansas_departm_top3.get` · `GET /services/primary_components_table/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Wording update for descriptions and remove repeating 3 in project size.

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
  "action": "government.usgis_kansas_departm_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Kansas Department of Health and Env…

`government.usgis_kansas_departm_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~21 ms

Get rows from any data layer published by Kansas Department of Health and Environment

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"High_Street_Gilpin_Data_Request"` |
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
  "action": "government.usgis_kansas_departm_rows.get",
  "inputs": {
    "service": "High_Street_Gilpin_Data_Request",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/CMAP_TPAT_Project_Layer/FeatureServer/0/query`: failed live test: site returned an error

