# Lane Communityu College

Public records and map data published by Lane Communityu College in the United States: maptypesreference, Greenlee Trust Prop WFL1, OR DrinkingWaterWebMap.

- **Category:** government
- **Website:** https://services2.arcgis.com/y9GDEOvLjm83zkoF/arcgis/rest/services
- **API:** https://services2.arcgis.com/y9GDEOvLjm83zkoF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lane Communityu College

`government.usgis_lane_community_services.list` · `GET /services` · passed 3/3 live tests, ~1455 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lane_community_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Maptypesreference (Lane Communityu College)

`government.usgis_lane_community_top1.get` · `GET /services/maptypesreference/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

GIS 151 Class Lab Reference Maps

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
  "action": "government.usgis_lane_community_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Greenlee Trust Prop WFL1 (Lane Communityu College)

`government.usgis_lane_community_top2.get` · `GET /services/Greenlee_Trust_Prop_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~145 ms

Greenlee Trust Prop WFL1, published by Lane Communityu College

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
  "action": "government.usgis_lane_community_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OR DrinkingWaterWebMap (Lane Communityu College)

`government.usgis_lane_community_top3.get` · `GET /services/OR_DrinkingWaterWebMap/FeatureServer/0/query` · passed 3/3 live tests, ~170 ms

This Web Service includes areas of surface and ground waterused for to provide public drinking water.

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
  "action": "government.usgis_lane_community_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lane Communityu College

`government.usgis_lane_community_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"maptypesreference"` |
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
  "action": "government.usgis_lane_community_rows.get",
  "inputs": {
    "service": "maptypesreference",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

