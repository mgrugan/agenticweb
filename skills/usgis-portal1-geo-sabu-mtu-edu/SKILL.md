# portal1-geo.sabu.mtu.edu

Public records and map data published by portal1-geo.sabu.mtu.edu in the United States: Roads, Rivers and Streams, Lakes and Ponds.

- **Category:** government
- **Website:** https://portal1-geo.sabu.mtu.edu/server/rest/services
- **API:** https://portal1-geo.sabu.mtu.edu/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by portal1-geo.sabu.mtu.edu

`government.usgis_portal1_geo_sa_services.list` · `GET /services` · passed 3/3 live tests, ~524 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_portal1_geo_sa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roads (portal1-geo.sabu.mtu.edu)

`government.usgis_portal1_geo_sa_top1.get` · `GET /services/Hosted/All_Roads__v17a_/FeatureServer/0/query` · passed 3/3 live tests, ~737 ms

Michigan roads (v17).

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
  "action": "government.usgis_portal1_geo_sa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rivers and Streams (portal1-geo.sabu.mtu.edu)

`government.usgis_portal1_geo_sa_top2.get` · `GET /services/Hosted/Hydrography_Lines__v17a_/FeatureServer/0/query` · passed 3/3 live tests, ~721 ms

Rivers and Streams of Michigan (v17).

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
  "action": "government.usgis_portal1_geo_sa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lakes and Ponds (portal1-geo.sabu.mtu.edu)

`government.usgis_portal1_geo_sa_top3.get` · `GET /services/Hosted/Hydrography_Polygons__v17a/FeatureServer/0/query` · passed 3/3 live tests, ~229 ms

Michigan's lakes and ponds (v17).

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
  "action": "government.usgis_portal1_geo_sa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://portal1-geo.sabu.mtu.edu.

