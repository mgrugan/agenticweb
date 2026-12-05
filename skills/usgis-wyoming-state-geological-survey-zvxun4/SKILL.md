# Wyoming State Geological Survey

Public records and map data published by Wyoming State Geological Survey in the United States: Seminoe Dam NE 24k Bedrock Geologic Map, Muddy Gap 24k Bedrock Geologic Map, DRAFT Southern Laramie Mountains 24k Bedrock Geologic Map.

- **Category:** government
- **Website:** https://services.arcgis.com/ZVXun4Ck7l8zItie/arcgis/rest/services
- **API:** https://services.arcgis.com/ZVXun4Ck7l8zItie/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wyoming State Geological Survey

`government.usgis_wyoming_state_services.list` · `GET /services` · passed 3/3 live tests, ~221 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wyoming_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Seminoe Dam NE 24k Bedrock Geologic Map (Wyoming State Geological Survey)

`government.usgis_wyoming_state_top1.get` · `GET /services/Seminoe_Dam_NE_24k_Bedrock_Geologic_Map/FeatureServer/3/query` · passed 3/3 live tests, ~126 ms

Geologic map of the Seminoe Dam NE quadrangle, Carbon County, Wyoming.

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
  "action": "government.usgis_wyoming_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Muddy Gap 24k Bedrock Geologic Map (Wyoming State Geological Survey)

`government.usgis_wyoming_state_top2.get` · `GET /services/Muddy_Gap_24k_Bedrock_Geologic_Map/FeatureServer/3/query` · passed 3/3 live tests, ~158 ms

The purpose of this data release is to provide Geologic Map Schema (GeMS)-compliant data for the 1:24,000-scale geologic map of the Muddy Gap quadrangle, Carbon County, Wyoming. Development and publication of modern GIS data for geologic maps is foundational to geologic and geophysical mapping effor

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
  "action": "government.usgis_wyoming_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DRAFT Southern Laramie Mountains 24k Bedrock Geologic Map (Wyoming State Geol…

`government.usgis_wyoming_state_top3.get` · `GET /services/Southern_Laramie_Mountains_24k_Bedrock_Geologic_Map/FeatureServer/1/query` · passed 3/3 live tests, ~99 ms

Aggregated layers from SouthernLaramieMountains_24k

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
  "action": "government.usgis_wyoming_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wyoming State Geological Survey

`government.usgis_wyoming_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Seminoe_Dam_NE_24k_Bedrock_Geologic_Map"` |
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
  "action": "government.usgis_wyoming_state_rows.get",
  "inputs": {
    "service": "Seminoe_Dam_NE_24k_Bedrock_Geologic_Map",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

