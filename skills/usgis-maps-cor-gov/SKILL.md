# City of Richardson

Public records and map data published by City of Richardson in the United States: City Limits, Building Footprints, County Boundaries.

- **Category:** government
- **Website:** https://maps.cor.gov/arcgis/rest/services
- **API:** https://maps.cor.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Richardson

`government.usgis_maps_cor_services.list` · `GET /services` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_cor_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits (City of Richardson)

`government.usgis_maps_cor_top1.get` · `GET /services/AdministrativeArea/CityLimits/MapServer/0/query` · passed 3/3 live tests, ~67 ms

City of Richardson city limits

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
  "action": "government.usgis_maps_cor_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Building Footprints (City of Richardson)

`government.usgis_maps_cor_top2.get` · `GET /services/OpenData/BuildingFootprints/MapServer/0/query` · passed 3/3 live tests, ~450 ms

Building footprints and pavement layers within the City of Richardson, Tx.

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
  "action": "government.usgis_maps_cor_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Boundaries (City of Richardson)

`government.usgis_maps_cor_top3.get` · `GET /services/AdministrativeArea/Counties/MapServer/0/query` · passed 3/3 live tests, ~2385 ms

Three counties North Texas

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
  "action": "government.usgis_maps_cor_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.cor.gov.

