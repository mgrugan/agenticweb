# gis.buffalony.gov

Public records and map data published by gis.buffalony.gov in the United States: Parcels and Property Assessment, Buffalo City Boundary.

- **Category:** government
- **Website:** https://gis.buffalony.gov/server/rest/services
- **API:** https://gis.buffalony.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.buffalony.gov

`government.usgis_gis_buffalony_services.list` · `GET /services` · passed 3/3 live tests, ~730 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_buffalony_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels and Property Assessment (gis.buffalony.gov)

`government.usgis_gis_buffalony_top1.get` · `GET /services/Tax/Parcels_20252026/FeatureServer/0/query` · passed 3/3 live tests, ~461 ms

Parcel-level property assessment data for a local area, including ownership, valuation, deed, building, and location attributes.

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
  "action": "government.usgis_gis_buffalony_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Buffalo City Boundary (gis.buffalony.gov)

`government.usgis_gis_buffalony_top2.get` · `GET /services/BaseFiles/City_of_Buffalo_Boundary/FeatureServer/81/query` · passed 3/3 live tests, ~1105 ms

A boundary dataset for the City of Buffalo, New York, with geographic attributes and area measurements.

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
  "action": "government.usgis_gis_buffalony_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.buffalony.gov.

