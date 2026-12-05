# gis.rcgov.org

Public records and map data published by gis.rcgov.org in the United States: RCPC Open Data: Topography, RCPC Open Data: Parcels, Open Data - Parks.

- **Category:** government
- **Website:** https://gis.rcgov.org/server/rest/services
- **API:** https://gis.rcgov.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.rcgov.org

`government.usgis_gis_rcgov_services.list` · `GET /services` · passed 3/3 live tests, ~67 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_rcgov_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RCPC Open Data: Topography (gis.rcgov.org)

`government.usgis_gis_rcgov_top1.get` · `GET /services/OpenData/Topography/FeatureServer/10/query` · passed 3/3 live tests, ~868 ms

Topography layers for Pennington County, South Dakota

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
  "action": "government.usgis_gis_rcgov_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RCPC Open Data: Parcels (gis.rcgov.org)

`government.usgis_gis_rcgov_top2.get` · `GET /services/OpenData/TaxParcels/FeatureServer/0/query` · passed 3/3 live tests, ~672 ms

Parcel boundary information for Pennington County, South Dakota.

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
  "action": "government.usgis_gis_rcgov_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Open Data - Parks (gis.rcgov.org)

`government.usgis_gis_rcgov_top3.get` · `GET /services/OpenData/Parks/FeatureServer/0/query` · passed 3/3 live tests, ~978 ms

Parks and recreation information for Pennington County, South Dakota.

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
  "action": "government.usgis_gis_rcgov_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.rcgov.org.

