# U.S. Fish and Wildlife Service

Public records and map data published by U.S. Fish and Wildlife Service in the United States: Utilities, Contact Sensativity, PotVernPools.

- **Category:** government
- **Website:** https://services3.arcgis.com/i6sQi3PaY7S1nPsB/arcgis/rest/services
- **API:** https://services3.arcgis.com/i6sQi3PaY7S1nPsB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Fish and Wildlife Service

`government.usgis_u_s_fish_and_w_services.list` · `GET /services` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_fish_and_w_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utilities (U.S. Fish and Wildlife Service)

`government.usgis_u_s_fish_and_w_top1.get` · `GET /services/Utilities/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

Utilities from 2020 fly over.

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
  "action": "government.usgis_u_s_fish_and_w_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Contact Sensativity (U.S. Fish and Wildlife Service)

`government.usgis_u_s_fish_and_w_top2.get` · `GET /services/Contact_Sensativity/FeatureServer/0/query` · passed 3/3 live tests, ~189 ms

Results of archaeological reconnaissance survey of the Town of Mashpee, Massachusetts. The community-wide survey was conducted by PAL and coordinated through a grant awarded to the Mashpee Historical Commission (Mashpee HC) from the town.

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
  "action": "government.usgis_u_s_fish_and_w_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PotVernPools (U.S. Fish and Wildlife Service)

`government.usgis_u_s_fish_and_w_top3.get` · `GET /services/PotVernPools/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Mashpee area Potential Vernal Pools.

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
  "action": "government.usgis_u_s_fish_and_w_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Fish and Wildlife Service

`government.usgis_u_s_fish_and_w_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Utilities"` |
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
  "action": "government.usgis_u_s_fish_and_w_rows.get",
  "inputs": {
    "service": "Utilities",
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

