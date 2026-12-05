# maps.gilbertaz.gov

Public records and map data published by maps.gilbertaz.gov in the United States: Police Accident Calls, Recorded Plats.

- **Category:** government
- **Website:** https://maps.gilbertaz.gov/arcgis/rest/services
- **API:** https://maps.gilbertaz.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.gilbertaz.gov

`government.usgis_maps_gilbertaz_services.list` · `GET /services` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_gilbertaz_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Police Accident Calls (maps.gilbertaz.gov)

`government.usgis_maps_gilbertaz_top1.get` · `GET /services/OD/Community_Safety_Tables_1/MapServer/0/query` · passed 3/3 live tests, ~281 ms

This dataset lists all Gilbert Police Department calls related to accidents. The list includes the date and time of the call, an approximate address or intersection, the type of accident, and the response time for the accident.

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
  "action": "government.usgis_maps_gilbertaz_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Recorded Plats (maps.gilbertaz.gov)

`government.usgis_maps_gilbertaz_top2.get` · `GET /services/OD/Growth_Development_Maps_1/MapServer/0/query` · passed 3/3 live tests, ~287 ms

A plat map shows how land is subdivided into lots and tracts and often provides dedications of rights-of-way and easements.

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
  "action": "government.usgis_maps_gilbertaz_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.gilbertaz.gov.

