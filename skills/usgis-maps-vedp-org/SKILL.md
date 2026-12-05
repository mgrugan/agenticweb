# maps.vedp.org

Public records and map data published by maps.vedp.org in the United States: Enterprise Zones, Available Sites.

- **Category:** government
- **Website:** https://maps.vedp.org/arcgis/rest/services
- **API:** https://maps.vedp.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.vedp.org

`government.usgis_maps_vedp_services.list` · `GET /services` · passed 3/3 live tests, ~572 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_vedp_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Enterprise Zones (maps.vedp.org)

`government.usgis_maps_vedp_top1.get` · `GET /services/OpenData/OpenDataLayers/MapServer/18/query` · passed 3/3 live tests, ~722 ms

Enterprise Zones, published by maps.vedp.org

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
  "action": "government.usgis_maps_vedp_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Available Sites (maps.vedp.org)

`government.usgis_maps_vedp_top2.get` · `GET /services/OpenData/PropertiesSites/MapServer/0/query` · passed 3/3 live tests, ~106 ms

Boundaries of currently available Sites in Virginia, as featured in VEDP's Sites & Buildings Search.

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
  "action": "government.usgis_maps_vedp_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.vedp.org.

