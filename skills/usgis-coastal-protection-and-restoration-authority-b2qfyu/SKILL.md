# Coastal Protection and Restoration Authority of Louisiana (CPRA)

Public records and map data published by Coastal Protection and Restoration Authority of Louisiana (CPRA) in the United States: FoodAccessibilityQCA, GMF Drone Mapping WFL1, Gremel Wildlife Sanctuary.

- **Category:** government
- **Website:** https://services3.arcgis.com/b2QfyupaTyXpQw25/arcgis/rest/services
- **API:** https://services3.arcgis.com/b2QfyupaTyXpQw25/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Coastal Protection and Restoration Au…

`government.usgis_coastal_protec_services.list` · `GET /services` · passed 3/3 live tests, ~212 ms

List the map data services published by Coastal Protection and Restoration Authority of Louisiana (CPRA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_coastal_protec_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FoodAccessibilityQCA (Coastal Protection and Restoration Authority of Louisia…

`government.usgis_coastal_protec_top1.get` · `GET /services/FoodAccessibilityQCA/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Food Accessibility in the Quad Cities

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
  "action": "government.usgis_coastal_protec_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GMF Drone Mapping WFL1 (Coastal Protection and Restoration Authority of Louis…

`government.usgis_coastal_protec_top2.get` · `GET /services/GMF_Drone_Mapping_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

GCP and CP points for Green Mountain Falls Drone mapping. Spring 2022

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
  "action": "government.usgis_coastal_protec_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gremel Wildlife Sanctuary (Coastal Protection and Restoration Authority of Lo…

`government.usgis_coastal_protec_top3.get` · `GET /services/Gremel_Wildlife_Sanctuary/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

Gremel Wildlife Sanctuary | Site Features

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
  "action": "government.usgis_coastal_protec_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Coastal Protection and Restoration …

`government.usgis_coastal_protec_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~82 ms

Get rows from any data layer published by Coastal Protection and Restoration Authority of Louisiana (CPRA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FoodAccessibilityQCA"` |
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
  "action": "government.usgis_coastal_protec_rows.get",
  "inputs": {
    "service": "FoodAccessibilityQCA",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

