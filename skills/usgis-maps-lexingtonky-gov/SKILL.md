# maps.lexingtonky.gov

Public records and map data published by maps.lexingtonky.gov in the United States: Park, Infill and Redevelopment.

- **Category:** government
- **Website:** https://maps.lexingtonky.gov/lfucggis/rest/services
- **API:** https://maps.lexingtonky.gov/lfucggis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.lexingtonky.gov

`government.usgis_maps_lexington_services.list` · `GET /services` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_lexington_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Park (maps.lexingtonky.gov)

`government.usgis_maps_lexington_top1.get` · `GET /services/basemap_grayscale/MapServer/2/query` · passed 3/3 live tests, ~106 ms

Park, published by maps.lexingtonky.gov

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
  "action": "government.usgis_maps_lexington_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Infill and Redevelopment (maps.lexingtonky.gov)

`government.usgis_maps_lexington_top2.get` · `GET /services/planning/MapServer/0/query` · passed 3/3 live tests, ~52 ms

Infill and Redevelopment, published by maps.lexingtonky.gov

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
  "action": "government.usgis_maps_lexington_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.lexingtonky.gov.

