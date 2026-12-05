# gis.stgeorgela.gov

Public records and map data published by gis.stgeorgela.gov in the United States: St. George City Boundary and Council Districts, Subdivision Boundaries, St. George Address Points.

- **Category:** government
- **Website:** https://gis.stgeorgela.gov/server/rest/services
- **API:** https://gis.stgeorgela.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.stgeorgela.gov

`government.usgis_gis_stgeorgela_services.list` · `GET /services` · passed 3/3 live tests, ~788 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_stgeorgela_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### St. George City Boundary and Council Districts (gis.stgeorgela.gov)

`government.usgis_gis_stgeorgela_top1.get` · `GET /services/PublicAGOL/CoSG_CouncilDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~785 ms

Polygon boundary layers for the City of St. George and its council districts in East Baton Rouge Parish, Louisiana. The service supports municipal mapping, district lookup, and civic reference applications.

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
  "action": "government.usgis_gis_stgeorgela_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Subdivision Boundaries (gis.stgeorgela.gov)

`government.usgis_gis_stgeorgela_top2.get` · `GET /services/PublicAGOL/CoSG_Subdivisions/FeatureServer/0/query` · passed 3/3 live tests, ~204 ms

Public subdivision boundary layers for the City of St. George, Louisiana, supporting planning, parcel reference, and administrative review.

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
  "action": "government.usgis_gis_stgeorgela_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### St. George Address Points (gis.stgeorgela.gov)

`government.usgis_gis_stgeorgela_top3.get` · `GET /services/PublicAGOL/CoSG_Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

St. George Address point layer to be shared publicly and accessed via the GIS HUB home page.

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
  "action": "government.usgis_gis_stgeorgela_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.stgeorgela.gov.

