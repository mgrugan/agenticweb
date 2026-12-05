# OGRIP

Public records and map data published by OGRIP in the United States: County Boundaries - Ohio Only, Ohio County Boundaries, Ohio Township Boundaries.

- **Category:** government
- **Website:** https://maps.ohio.gov/arcgis/rest/services
- **API:** https://maps.ohio.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by OGRIP

`government.usgis_maps_ohio_services.list` · `GET /services` · passed 3/3 live tests, ~712 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_ohio_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Boundaries - Ohio Only (OGRIP)

`government.usgis_maps_ohio_top1.get` · `GET /services/OGRIP/boundaryData/MapServer/0/query` · passed 3/3 live tests, ~35 ms

County boundaries from OGRIP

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
  "action": "government.usgis_maps_ohio_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ohio County Boundaries (OGRIP)

`government.usgis_maps_ohio_top2.get` · `GET /services/Hosted/Ohio_County_Boundaries_Land_Only/FeatureServer/0/query` · passed 3/3 live tests, ~687 ms

The Official State of Ohio County Boundary as delineated and compiled from publicly available source The full list of resources consulted for this analysis is listed below.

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
  "action": "government.usgis_maps_ohio_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ohio Township Boundaries (OGRIP)

`government.usgis_maps_ohio_top3.get` · `GET /services/Hosted/Ohio_Township_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~576 ms

The Official State of Ohio Townships Boundary as delineated and compiled from publicly available sources. The full list of resources consulted for this analysis is listed in the description below.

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
  "action": "government.usgis_maps_ohio_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.ohio.gov.

