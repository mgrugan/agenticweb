# City of Redlands

Public records and map data published by City of Redlands in the United States: RHS Campus Map view, MUED CIP Project Map Layers, Census Tracts.

- **Category:** government
- **Website:** https://services.arcgis.com/FLM8UAw9y5MmuVTV/arcgis/rest/services
- **API:** https://services.arcgis.com/FLM8UAw9y5MmuVTV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Redlands

`government.usgis_city_of_redlan_services.list` · `GET /services` · passed 3/3 live tests, ~633 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_redlan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RHS Campus Map view (City of Redlands)

`government.usgis_city_of_redlan_top1.get` · `GET /services/RHS_Campus_Map_view/FeatureServer/8/query` · passed 3/3 live tests, ~189 ms

VIEW - RHS Campus Map for AGOL Web App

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
  "action": "government.usgis_city_of_redlan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MUED CIP Project Map Layers (City of Redlands)

`government.usgis_city_of_redlan_top2.get` · `GET /services/MUED_CIP_Project_Map_Layers/FeatureServer/1/query` · passed 3/3 live tests, ~202 ms

FY21/22 MUED CIP Project Map layers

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
  "action": "government.usgis_city_of_redlan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Census Tracts (City of Redlands)

`government.usgis_city_of_redlan_top3.get` · `GET /services/Census_Tract/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

Clipped Census Tracts.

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
  "action": "government.usgis_city_of_redlan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Redlands

`government.usgis_city_of_redlan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RHS_Campus_Map_view"` |
| `layer` | yes | integer | `8` |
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
  "action": "government.usgis_city_of_redlan_rows.get",
  "inputs": {
    "service": "RHS_Campus_Map_view",
    "layer": 8,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

