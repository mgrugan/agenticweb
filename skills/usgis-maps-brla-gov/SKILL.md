# Department of Information Services

Public records and map data published by Department of Information Services in the United States: Parish Boundary, City Limit, ZIP Code.

- **Category:** government
- **Website:** https://maps.brla.gov/gis/rest/services
- **API:** https://maps.brla.gov/gis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of Information Services

`government.usgis_maps_brla_services.list` · `GET /services` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_brla_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parish Boundary (Department of Information Services)

`government.usgis_maps_brla_top1.get` · `GET /services/Governmental_Units/Parish_Boundary/MapServer/0/query` · passed 3/3 live tests, ~78 ms

ArcGIS Server map service displaying the boundary of EBRP.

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
  "action": "government.usgis_maps_brla_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limit (Department of Information Services)

`government.usgis_maps_brla_top2.get` · `GET /services/Governmental_Units/City_Limit/MapServer/0/query` · passed 3/3 live tests, ~222 ms

ArcGIS Server map service displaying the city limit boundaries in EBRP.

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
  "action": "government.usgis_maps_brla_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ZIP Code (Department of Information Services)

`government.usgis_maps_brla_top3.get` · `GET /services/Governmental_Units/ZIP_Code/MapServer/0/query` · passed 3/3 live tests, ~75 ms

ArcGIS Server map service displaying ZIP Code boundaries in EBRP.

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
  "action": "government.usgis_maps_brla_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.brla.gov.

