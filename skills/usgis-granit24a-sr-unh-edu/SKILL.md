# granit24a.sr.unh.edu

Public records and map data published by granit24a.sr.unh.edu in the United States: NH Bathymetry - Lakes (Polygons), New Hampshire Political Boundaries - City Town.

- **Category:** government
- **Website:** https://granit24a.sr.unh.edu/hosting/rest/services
- **API:** https://granit24a.sr.unh.edu/hosting/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by granit24a.sr.unh.edu

`government.usgis_granit24a_sr_u_services.list` · `GET /services` · passed 3/3 live tests, ~83 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_granit24a_sr_u_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NH Bathymetry - Lakes (Polygons) (granit24a.sr.unh.edu)

`government.usgis_granit24a_sr_u_top1.get` · `GET /services/Hosted/EDP_Bathymetry_Lakes/FeatureServer/0/query` · passed 3/3 live tests, ~51 ms

This dataset was created to calculate lake volume for lake trophic classification and to provide lake stake holders with a bathymetric map. USE THIS DATA AT YOUR OWN RISK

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
  "action": "government.usgis_granit24a_sr_u_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Hampshire Political Boundaries - City Town (granit24a.sr.unh.edu)

`government.usgis_granit24a_sr_u_top2.get` · `GET /services/Hosted/GV_BaseLayers/FeatureServer/0/query` · passed 3/3 live tests, ~155 ms

These data may be used to construct municipal, regional, or statewide base maps.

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
  "action": "government.usgis_granit24a_sr_u_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://granit24a.sr.unh.edu.

