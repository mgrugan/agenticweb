# bloomington.in.gov

Public records and map data published by bloomington.in.gov in the United States: Bloomington Municipal Boundary, Official Zoning Districts, Address Points.

- **Category:** government
- **Website:** https://bloomington.in.gov/arcgis-server/rest/services
- **API:** https://bloomington.in.gov/arcgis-server/rest
- **robots.txt:** 57 rules apply, crawl delay 2s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by bloomington.in.gov

`government.usgis_bloomington_in_services.list` · `GET /services` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bloomington_in_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bloomington Municipal Boundary (bloomington.in.gov)

`government.usgis_bloomington_in_top1.get` · `GET /services/DataPortal/DataPortal_PoliticalBoundaries/MapServer/1/query` · passed 3/3 live tests, ~56 ms

City of Bloomington Municipal Boundary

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
  "action": "government.usgis_bloomington_in_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Official Zoning Districts (bloomington.in.gov)

`government.usgis_bloomington_in_top2.get` · `GET /services/DataPortal/DataPortal_PlanningZoning/MapServer/47/query` · passed 3/3 live tests, ~53 ms

City of Bloomington Zoning Districts layer. Managed by the ITS GIS Division.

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
  "action": "government.usgis_bloomington_in_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points (bloomington.in.gov)

`government.usgis_bloomington_in_top3.get` · `GET /services/DataPortal/DataPortal_BuildingsAddresses/MapServer/4/query` · passed 3/3 live tests, ~204 ms

City of Bloomington Address points.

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
  "action": "government.usgis_bloomington_in_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://bloomington.in.gov.

