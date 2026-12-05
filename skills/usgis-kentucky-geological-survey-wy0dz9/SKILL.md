# Kentucky Geological Survey

Public records and map data published by Kentucky Geological Survey in the United States: Missouri Congressional Districts 2022, Impaired Rivers and Watersheds, WarrenCounty Sinkhole.

- **Category:** government
- **Website:** https://services.arcgis.com/wY0DZ9Hb4rEvPapL/arcgis/rest/services
- **API:** https://services.arcgis.com/wY0DZ9Hb4rEvPapL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kentucky Geological Survey

`government.usgis_kentucky_geolo_services.list` · `GET /services` · passed 3/3 live tests, ~193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kentucky_geolo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Missouri Congressional Districts 2022 (Kentucky Geological Survey)

`government.usgis_kentucky_geolo_top1.get` · `GET /services/Missouri_Congressional_Districts_2022/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Missouri's Congressional Districts following the 2020 US Census.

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
  "action": "government.usgis_kentucky_geolo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Impaired Rivers and Watersheds (Kentucky Geological Survey)

`government.usgis_kentucky_geolo_top2.get` · `GET /services/Impaired_Rivers_and_Watersheds/FeatureServer/1/query` · passed 3/3 live tests, ~110 ms

EPA defined impaired rivers and watersheds in Warren County, KY.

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
  "action": "government.usgis_kentucky_geolo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WarrenCounty Sinkhole (Kentucky Geological Survey)

`government.usgis_kentucky_geolo_top3.get` · `GET /services/WarrenCounty_Sinkhole/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Karst areas in Warren County, KY.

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
  "action": "government.usgis_kentucky_geolo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Kentucky Geological Survey

`government.usgis_kentucky_geolo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Missouri_Congressional_Districts_2022"` |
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
  "action": "government.usgis_kentucky_geolo_rows.get",
  "inputs": {
    "service": "Missouri_Congressional_Districts_2022",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

