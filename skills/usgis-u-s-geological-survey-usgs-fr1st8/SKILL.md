# U.S. Geological Survey (USGS)

Public records and map data published by U.S. Geological Survey (USGS) in the United States: Armored Shoreline Distribution, Georgia Shoreline Change 1930s to 2000, Historic Shorelines.

- **Category:** government
- **Website:** https://services6.arcgis.com/Fr1St8uKGFocXUEL/arcgis/rest/services
- **API:** https://services6.arcgis.com/Fr1St8uKGFocXUEL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Geological Survey (USGS)

`government.usgis_u_s_geological_services.list` · `GET /services` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_geological_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Armored Shoreline Distribution (U.S. Geological Survey (USGS))

`government.usgis_u_s_geological_top1.get` · `GET /services/Armored_Shoreline_Distribution/FeatureServer/16/query` · passed 3/3 live tests, ~115 ms

Summary Armoring of the shoreline prohibits intertidal environments from migrating inland and encroaching onto existing uplands as sea level rises. While armoring protects upland property, it leads to degradation of intertidal ecosystems. Knowing the distribution of armored shorelines is a first ste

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
  "action": "government.usgis_u_s_geological_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Georgia Shoreline Change 1930s to 2000 (U.S. Geological Survey (USGS))

`government.usgis_u_s_geological_top2.get` · `GET /services/Georgia_Shoreline_Change__1930s_to_2000_/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Georgia Shoreline Change 1930s to 2000, published by U.S. Geological Survey (USGS)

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
  "action": "government.usgis_u_s_geological_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historic Shorelines (U.S. Geological Survey (USGS))

`government.usgis_u_s_geological_top3.get` · `GET /services/Historic_Shorelines/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Historic Shorelines, published by U.S. Geological Survey (USGS)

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
  "action": "government.usgis_u_s_geological_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Geological Survey (USGS)

`government.usgis_u_s_geological_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Armored_Shoreline_Distribution"` |
| `layer` | yes | integer | `16` |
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
  "action": "government.usgis_u_s_geological_rows.get",
  "inputs": {
    "service": "Armored_Shoreline_Distribution",
    "layer": 16,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

