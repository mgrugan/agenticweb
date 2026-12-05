# Washington County Surveyor's Office

Public records and map data published by Washington County Surveyor's Office in the United States: Parcels - Washington Co, City Limits - Washington Co.

- **Category:** government
- **Website:** https://maps.co.washington.mn.us/arcgis/rest/services
- **API:** https://maps.co.washington.mn.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington County Surveyor's Office

`government.usgis_maps_washingto_services.list` · `GET /services` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_washingto_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels - Washington Co (Washington County Surveyor's Office)

`government.usgis_maps_washingto_top1.get` · `GET /services/GISViewer/Parcels/MapServer/0/query` · passed 3/3 live tests, ~48 ms

Parcels Rest Service From Washington County.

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
  "action": "government.usgis_maps_washingto_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits - Washington Co (Washington County Surveyor's Office)

`government.usgis_maps_washingto_top2.get` · `GET /services/GISViewer/Boundaries/MapServer/0/query` · passed 3/3 live tests, ~47 ms

City Boundary Rest Service From Washington County.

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
  "action": "government.usgis_maps_washingto_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.co.washington.mn.us.

