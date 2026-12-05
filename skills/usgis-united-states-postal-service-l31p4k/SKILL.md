# United States Postal Service

Public records and map data published by United States Postal Service in the United States: OpioidOD by Zip Code V4, SCSO Emergency Services Response Map WFL1, PH Basemap WFL1.

- **Category:** government
- **Website:** https://services8.arcgis.com/L31p4Kvi5t2HjDqc/arcgis/rest/services
- **API:** https://services8.arcgis.com/L31p4Kvi5t2HjDqc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by United States Postal Service

`government.usgis_united_states_services.list` · `GET /services` · passed 3/3 live tests, ~400 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_united_states_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OpioidOD by Zip Code V4 (United States Postal Service)

`government.usgis_united_states_top1.get` · `GET /services/OpioidOD_by_Zip_Code_V4/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Drug-related overdoses by U.S. ZIP Code Areas (Five-Digit) for Saratoga County, NY.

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
  "action": "government.usgis_united_states_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SCSO Emergency Services Response Map WFL1 (United States Postal Service)

`government.usgis_united_states_top2.get` · `GET /services/SCSO_Emergency_Services_Response_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~51 ms

911 Response Zones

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
  "action": "government.usgis_united_states_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PH Basemap WFL1 (United States Postal Service)

`government.usgis_united_states_top3.get` · `GET /services/PH_Basemap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Saratoga County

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
  "action": "government.usgis_united_states_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by United States Postal Service

`government.usgis_united_states_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OpioidOD_by_Zip_Code_V4"` |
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
  "action": "government.usgis_united_states_rows.get",
  "inputs": {
    "service": "OpioidOD_by_Zip_Code_V4",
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

