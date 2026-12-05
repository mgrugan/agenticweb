# Office of Surface Mining Reclamation and Enforcement 2024

Public records and map data published by Office of Surface Mining Reclamation and Enforcement 2024 in the United States: Navajo Mine Areas Public, Navajo Mine Area Labels, BSA Boy Scout Camp Border.

- **Category:** government
- **Website:** https://services.arcgis.com/Vsy5ieu7PwNdunLd/arcgis/rest/services
- **API:** https://services.arcgis.com/Vsy5ieu7PwNdunLd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Office of Surface Mining Reclamation …

`government.usgis_office_of_surf_services.list` · `GET /services` · passed 3/3 live tests, ~237 ms

List the map data services published by Office of Surface Mining Reclamation and Enforcement 2024

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_office_of_surf_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Navajo Mine Areas Public (Office of Surface Mining Reclamation and Enforcemen…

`government.usgis_office_of_surf_top1.get` · `GET /services/Navajo_Mine_Areas_Public/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

This layer is part of the Navajo Mine StoryMap.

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
  "action": "government.usgis_office_of_surf_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Navajo Mine Area Labels (Office of Surface Mining Reclamation and Enforcement…

`government.usgis_office_of_surf_top2.get` · `GET /services/Navajo_MineArea_Labels/FeatureServer/0/query` · passed 3/3 live tests, ~158 ms

This layer is part of the Navajo Mine StoryMap.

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
  "action": "government.usgis_office_of_surf_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BSA Boy Scout Camp Border (Office of Surface Mining Reclamation and Enforceme…

`government.usgis_office_of_surf_top3.get` · `GET /services/Boy_Scout_Camp/FeatureServer/6/query` · passed 3/3 live tests, ~107 ms

This data shows the outer border to Bechtel Summit Reserve, a Scouting property, located in Southern Weest Virginia.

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
  "action": "government.usgis_office_of_surf_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Office of Surface Mining Reclamatio…

`government.usgis_office_of_surf_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

Get rows from any data layer published by Office of Surface Mining Reclamation and Enforcement 2024

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Navajo_Mine_Areas_Public"` |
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
  "action": "government.usgis_office_of_surf_rows.get",
  "inputs": {
    "service": "Navajo_Mine_Areas_Public",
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

