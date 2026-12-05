# NJ Highlands Council

Public records and map data published by NJ Highlands Council in the United States: Preservation and Planning Area, Highlands Redevelopment Areas, Prime Groundwater Recharge.

- **Category:** government
- **Website:** https://services6.arcgis.com/ZrVlS0wslq8Nvq5I/arcgis/rest/services
- **API:** https://services6.arcgis.com/ZrVlS0wslq8Nvq5I/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NJ Highlands Council

`government.usgis_nj_highlands_c_services.list` · `GET /services` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nj_highlands_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Preservation and Planning Area (NJ Highlands Council)

`government.usgis_nj_highlands_c_top1.get` · `GET /services/Preservation_and_Planning_Area/FeatureServer/1/query` · passed 3/3 live tests, ~87 ms

The purpose of this data set is to provide an accurate depiction of the Highlands Preservation and Planning Area Boundaries as defined by the act to use for...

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
  "action": "government.usgis_nj_highlands_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Highlands Redevelopment Areas (NJ Highlands Council)

`government.usgis_nj_highlands_c_top2.get` · `GET /services/HL_Redevelopment_Areas/FeatureServer/67/query` · passed 3/3 live tests, ~161 ms

New Jersey Highlands Redevelopment Areas approved by the Highlands Council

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
  "action": "government.usgis_nj_highlands_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Prime Groundwater Recharge (NJ Highlands Council)

`government.usgis_nj_highlands_c_top3.get` · `GET /services/Prime_Groundwater_Recharge/FeatureServer/1/query` · passed 3/3 live tests, ~97 ms

The Prime Ground Water Recharge Area was developed to delineate coverage of which depicts areas of recharge volume efficiency within the NJ Highlands Region for implementation of the NJ Highlands Regional Master Plan. Updated August 4, 2025.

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
  "action": "government.usgis_nj_highlands_c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NJ Highlands Council

`government.usgis_nj_highlands_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Preservation_and_Planning_Area"` |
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
  "action": "government.usgis_nj_highlands_c_rows.get",
  "inputs": {
    "service": "Preservation_and_Planning_Area",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

