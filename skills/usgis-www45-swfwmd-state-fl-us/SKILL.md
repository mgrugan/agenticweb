# Southwest Florida Water Management District

Public records and map data published by Southwest Florida Water Management District in the United States: 5 Ft Elevation Contours, National Wetlands Inventory, Florida Counties.

- **Category:** government
- **Website:** https://www45.swfwmd.state.fl.us/arcgis12/rest/services
- **API:** https://www45.swfwmd.state.fl.us/arcgis12/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Southwest Florida Water Management Di…

`government.usgis_www45_swfwmd_s_services.list` · `GET /services` · passed 3/3 live tests, ~131 ms

List the map data services published by Southwest Florida Water Management District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_www45_swfwmd_s_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 5 Ft Elevation Contours (Southwest Florida Water Management District)

`government.usgis_www45_swfwmd_s_top1.get` · `GET /services/OpenData/Elevation/MapServer/0/query` · passed 3/3 live tests, ~186 ms

Five foot contour elevation for Sumter County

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
  "action": "government.usgis_www45_swfwmd_s_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### National Wetlands Inventory (Southwest Florida Water Management District)

`government.usgis_www45_swfwmd_s_top2.get` · `GET /services/OpenData/Environmental/MapServer/0/query` · passed 3/3 live tests, ~200 ms

Wetland locations and classifications as defined by the U.S. Fish and Wildlife Service National Wetlands Inventory. This service is for the Open Data Download application for the Southwest Florida Water Management District.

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
  "action": "government.usgis_www45_swfwmd_s_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Florida Counties (Southwest Florida Water Management District)

`government.usgis_www45_swfwmd_s_top3.get` · `GET /services/OpenData/Boundaries/MapServer/0/query` · passed 3/3 live tests, ~153 ms

Polygon counties within Florida. This service is for the Open Data Download application for the Southwest Florida Water Management District.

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
  "action": "government.usgis_www45_swfwmd_s_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://www45.swfwmd.state.fl.us.

