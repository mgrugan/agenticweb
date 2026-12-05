# North Carolina Wildlife Resources Commission

Public records and map data published by North Carolina Wildlife Resources Commission in the United States: NCWRC Game Land Access, NCWRC Game Land Trails Roads, NCWRC Game Lands - detail.

- **Category:** government
- **Website:** https://services1.arcgis.com/YfqBAUM5nWR3yhGP/arcgis/rest/services
- **API:** https://services1.arcgis.com/YfqBAUM5nWR3yhGP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Carolina Wildlife Resources Com…

`government.usgis_north_carolina_services.list` · `GET /services` · passed 3/3 live tests, ~200 ms

List the map data services published by North Carolina Wildlife Resources Commission

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_carolina_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NCWRC Game Land Access (North Carolina Wildlife Resources Commission)

`government.usgis_north_carolina_top1.get` · `GET /services/Game_Land_Access/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Parking, camping areas, hunting blinds and public shooting ranges associated with NCWRC-managed Game Lands.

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
  "action": "government.usgis_north_carolina_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NCWRC Game Land Trails Roads (North Carolina Wildlife Resources Commission)

`government.usgis_north_carolina_top2.get` · `GET /services/GLtrails_roads/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

NCWRC Game Land Trails and Roads.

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
  "action": "government.usgis_north_carolina_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NCWRC Game Lands - detail (North Carolina Wildlife Resources Commission)

`government.usgis_north_carolina_top3.get` · `GET /services/gamelands_detail/FeatureServer/22/query` · passed 3/3 live tests, ~85 ms

NCWRC Game Land detailed information.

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
  "action": "government.usgis_north_carolina_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North Carolina Wildlife Resources C…

`government.usgis_north_carolina_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~59 ms

Get rows from any data layer published by North Carolina Wildlife Resources Commission

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Game_Land_Access"` |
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
  "action": "government.usgis_north_carolina_rows.get",
  "inputs": {
    "service": "Game_Land_Access",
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

