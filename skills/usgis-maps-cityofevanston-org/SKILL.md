# maps.cityofevanston.org

Public records and map data published by maps.cityofevanston.org in the United States: Special Service Areas (SSAs), Water bodies.

- **Category:** government
- **Website:** https://maps.cityofevanston.org/arcgis/rest/services
- **API:** https://maps.cityofevanston.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.cityofevanston.org

`government.usgis_maps_cityofeva_services.list` · `GET /services` · passed 3/3 live tests, ~624 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_cityofeva_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Special Service Areas (SSAs) (maps.cityofevanston.org)

`government.usgis_maps_cityofeva_top1.get` · `GET /services/OpenData/ArcGISOpenData2Administrative/MapServer/0/query` · passed 3/3 live tests, ~53 ms

Special Service Areas (SSAs)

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
  "action": "government.usgis_maps_cityofeva_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water bodies (maps.cityofevanston.org)

`government.usgis_maps_cityofeva_top2.get` · `GET /services/OpenData/ArcGISOpenData/MapServer/0/query` · passed 3/3 live tests, ~529 ms

Bodies of water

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
  "action": "government.usgis_maps_cityofeva_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.cityofevanston.org.

