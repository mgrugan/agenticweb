# Rice County GIS

Public records and map data published by Rice County GIS in the United States: Rice County Highway Dept 2023 Construction Plan WFL, SpringLoadRestrictions2023 WFL1, Rice County Highway Dept 2024 Maintenance Construction Plan WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/EXmjskXJEd1IH32l/arcgis/rest/services
- **API:** https://services.arcgis.com/EXmjskXJEd1IH32l/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Rice County GIS

`government.usgis_rice_county_gi_services.list` · `GET /services` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rice_county_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Rice County Highway Dept 2023 Construction Plan WFL (Rice County GIS)

`government.usgis_rice_county_gi_top1.get` · `GET /services/Rice_County_Highway_Dept__2023_Transportation_Improvement_Plan_WFL1/FeatureServer/21/query` · passed 3/3 live tests, ~120 ms

A map of Rice County's 2023 construction and road improvement plan. Version Date: 1/30/2023.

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
  "action": "government.usgis_rice_county_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SpringLoadRestrictions2023 WFL1 (Rice County GIS)

`government.usgis_rice_county_gi_top2.get` · `GET /services/SpringLoadRestrictions2023_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

SpringLoadRestrictions2023 WFL1, published by Rice County GIS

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
  "action": "government.usgis_rice_county_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rice County Highway Dept 2024 Maintenance Construction Plan WFL1 (Rice County…

`government.usgis_rice_county_gi_top3.get` · `GET /services/Rice_County_Highway_Dept__2024_Maintenance___Construction_Plan_WFL1/FeatureServer/21/query` · passed 3/3 live tests, ~119 ms

Rice County Highway Dept 2024 Maintenance Construction Plan WFL1, published by Rice County GIS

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
  "action": "government.usgis_rice_county_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Rice County GIS

`government.usgis_rice_county_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~93 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Rice_County_Highway_Dept__2023_Transportation_Improvement_Plan_WFL1"` |
| `layer` | yes | integer | `21` |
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
  "action": "government.usgis_rice_county_gi_rows.get",
  "inputs": {
    "service": "Rice_County_Highway_Dept__2023_Transportation_Improvement_Plan_WFL1",
    "layer": 21,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

