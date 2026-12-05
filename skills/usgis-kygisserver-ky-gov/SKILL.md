# Water Resource Information System (WRIS)

Public records and map data published by Water Resource Information System (WRIS) in the United States: Kentucky Corporate Boundary Polygons, Ky Public Hunting Areas Restricted, Counties.

- **Category:** government
- **Website:** https://kygisserver.ky.gov/arcgis/rest/services
- **API:** https://kygisserver.ky.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Water Resource Information System (WRIS)

`government.usgis_kygisserver_ky_services.list` · `GET /services` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kygisserver_ky_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Kentucky Corporate Boundary Polygons (Water Resource Information System (WRIS))

`government.usgis_kygisserver_ky_top1.get` · `GET /services/WGS84WM_Services/Ky_CityBnd_Polygon_WGS84WM/MapServer/0/query` · passed 3/3 live tests, ~202 ms

Corporate (City) Boundaries in the Commonwealth of Kentucky - Polygons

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
  "action": "government.usgis_kygisserver_ky_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ky Public Hunting Areas Restricted (Water Resource Information System (WRIS))

`government.usgis_kygisserver_ky_top2.get` · `GET /services/WGS84WM_Services/Ky_Public_Hunting_Areas_WGS84WM/MapServer/0/query` · passed 3/3 live tests, ~157 ms

Restricted Hunting Areas in the Commonwealth of Kentucky.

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
  "action": "government.usgis_kygisserver_ky_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Counties (Water Resource Information System (WRIS))

`government.usgis_kygisserver_ky_top3.get` · `GET /services/WGS84WM_Services/Ky_CountyLines_WGS84WM/MapServer/0/query` · passed 3/3 live tests, ~249 ms

This is a layer published on kygisserver and represents the Kentucky County Boundaries.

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
  "action": "government.usgis_kygisserver_ky_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://kygisserver.ky.gov.

