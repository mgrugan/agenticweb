# U.S. EPA Office of Land and Emergency Management

Public records and map data published by U.S. EPA Office of Land and Emergency Management in the United States: MI FI Map WFL1, MichigaFIMap WFL1, Michigan Food Insecurity Map WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/4ezfu5dIwH83BUNL/arcgis/rest/services
- **API:** https://services1.arcgis.com/4ezfu5dIwH83BUNL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. EPA Office of Land and Emergency…

`government.usgis_u_s_epa_office_services.list` · `GET /services` · passed 3/3 live tests, ~2557 ms

List the map data services published by U.S. EPA Office of Land and Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_epa_office_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MI FI Map WFL1 (U.S. EPA Office of Land and Emergency Management)

`government.usgis_u_s_epa_office_top1.get` · `GET /services/MI_FI_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

map of food insecurity across Michigan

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
  "action": "government.usgis_u_s_epa_office_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MichigaFIMap WFL1 (U.S. EPA Office of Land and Emergency Management)

`government.usgis_u_s_epa_office_top2.get` · `GET /services/MichigaFIMap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

michigan fi map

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
  "action": "government.usgis_u_s_epa_office_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Michigan Food Insecurity Map WFL1 (U.S. EPA Office of Land and Emergency Mana…

`government.usgis_u_s_epa_office_top3.get` · `GET /services/Michigan_Food_Insecurity_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

michigan food insecurity map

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
  "action": "government.usgis_u_s_epa_office_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. EPA Office of Land and Emergen…

`government.usgis_u_s_epa_office_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~86 ms

Get rows from any data layer published by U.S. EPA Office of Land and Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MI_FI_Map_WFL1"` |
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
  "action": "government.usgis_u_s_epa_office_rows.get",
  "inputs": {
    "service": "MI_FI_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

