# City of Sioux Falls

Public records and map data published by City of Sioux Falls in the United States: City Limits, Zoning - Conditional Rezoning, Storm Water Inlet.

- **Category:** government
- **Website:** https://gis.siouxfalls.gov/arcgis/rest/services
- **API:** https://gis.siouxfalls.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Sioux Falls

`government.usgis_gis_siouxfalls_services.list` · `GET /services` · passed 3/3 live tests, ~64 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_siouxfalls_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits (City of Sioux Falls)

`government.usgis_gis_siouxfalls_top1.get` · `GET /services/Data/Community/MapServer/74/query` · passed 3/3 live tests, ~479 ms

Feature layer containing the authoritative city limit polygon for Sioux Falls, South Dakota and non-authoritative city limit polygons in the surrounding area.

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
  "action": "government.usgis_gis_siouxfalls_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning - Conditional Rezoning (City of Sioux Falls)

`government.usgis_gis_siouxfalls_top2.get` · `GET /services/Data/Property/MapServer/0/query` · passed 3/3 live tests, ~197 ms

Feature layer containing authoritative conditional rezoning polygons for Sioux Falls, South Dakota.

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
  "action": "government.usgis_gis_siouxfalls_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Storm Water Inlet (City of Sioux Falls)

`government.usgis_gis_siouxfalls_top3.get` · `GET /services/Data/Storm/MapServer/1/query` · passed 3/3 live tests, ~662 ms

Feature layer containing storm water inlet information in the City of Sioux Falls, South Dakota.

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
  "action": "government.usgis_gis_siouxfalls_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.siouxfalls.gov.

