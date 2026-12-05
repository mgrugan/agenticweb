# gis.stevenscountywa.gov

Public records and map data published by gis.stevenscountywa.gov in the United States: Externalparcels, AdministrativeBoundaries.

- **Category:** government
- **Website:** https://gis.stevenscountywa.gov/server/rest/services
- **API:** https://gis.stevenscountywa.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.stevenscountywa.gov

`government.usgis_gis_stevenscou_services.list` · `GET /services` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_stevenscou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Externalparcels (gis.stevenscountywa.gov)

`government.usgis_gis_stevenscou_top1.get` · `GET /services/Externalparcels/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Parcels for public use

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
  "action": "government.usgis_gis_stevenscou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AdministrativeBoundaries (gis.stevenscountywa.gov)

`government.usgis_gis_stevenscou_top2.get` · `GET /services/AdministrativeBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Data Share. Administrative Boundaries-Electoral Districts, Law, Fire, Schools, Grazing, Reservation Boundary, Zip Code Boundaries- for internal and external use.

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
  "action": "government.usgis_gis_stevenscou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.stevenscountywa.gov

`government.usgis_gis_stevenscou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~77 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Externalparcels"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_gis_stevenscou_rows.get",
  "inputs": {
    "service": "Externalparcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.stevenscountywa.gov.

