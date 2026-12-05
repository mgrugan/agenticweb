# Baltimore Metropolitan Council

Public records and map data published by Baltimore Metropolitan Council in the United States: Baltimore Region Public Transit (routes), MPO Boundary line, Regional Bicycle Facilities Inventory.

- **Category:** government
- **Website:** https://gis.baltometro.org/arcgis/rest/services
- **API:** https://gis.baltometro.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Baltimore Metropolitan Council

`government.usgis_gis_baltometro_services.list` · `GET /services` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_baltometro_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Baltimore Region Public Transit (routes) (Baltimore Metropolitan Council)

`government.usgis_gis_baltometro_top1.get` · `GET /services/Transit/PublicTransit/MapServer/0/query` · passed 3/3 live tests, ~50 ms

Snapshot of public transit routes in the Baltimore metropolitan region as of December 2025.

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
  "action": "government.usgis_gis_baltometro_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MPO Boundary line (Baltimore Metropolitan Council)

`government.usgis_gis_baltometro_top2.get` · `GET /services/MPO_Boundary/MapServer/0/query` · passed 3/3 live tests, ~48 ms

Metropolitan Planning Organization (MPO) boundary line for the Baltimore Regional Transportation Board (BRTB) as of the 2020 Census.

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
  "action": "government.usgis_gis_baltometro_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Regional Bicycle Facilities Inventory (Baltimore Metropolitan Council)

`government.usgis_gis_baltometro_top3.get` · `GET /services/BikePed/BBR_Regional_Bicycle_Facilities/MapServer/0/query` · passed 3/3 live tests, ~46 ms

This layer contains the Regional Bicycle Facilities Inventory (RBFI) dataset for the member jurisdictions of the Baltimore Metropolitan Council (Anne Arundel, Baltimore, Carroll, Harford, Howard, and Queen Anne's counties along with Baltimore City and the City of Annapolis).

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
  "action": "government.usgis_gis_baltometro_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.baltometro.org.

