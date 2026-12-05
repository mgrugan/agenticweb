# maps.cityofdubuque.org

Public records and map data published by maps.cityofdubuque.org in the United States: City Storm Sewer, City Electric (Read Only), City Water.

- **Category:** government
- **Website:** https://maps.cityofdubuque.org/arcgisweb2/rest/services
- **API:** https://maps.cityofdubuque.org/arcgisweb2/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.cityofdubuque.org

`government.usgis_maps_cityofdub_services.list` · `GET /services` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_cityofdub_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Storm Sewer (maps.cityofdubuque.org)

`government.usgis_maps_cityofdub_top1.get` · `GET /services/Base_Map_Layers/Storm_Sewer/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

City Storm Sewer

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
  "action": "government.usgis_maps_cityofdub_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Electric (Read Only) (maps.cityofdubuque.org)

`government.usgis_maps_cityofdub_top2.get` · `GET /services/Base_Map_Layers/Electric/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

City of Dubuque Electrical System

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
  "action": "government.usgis_maps_cityofdub_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Water (maps.cityofdubuque.org)

`government.usgis_maps_cityofdub_top3.get` · `GET /services/Base_Map_Layers/Water/FeatureServer/0/query` · passed 3/3 live tests, ~296 ms

City Water Distribution Network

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
  "action": "government.usgis_maps_cityofdub_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.cityofdubuque.org.

