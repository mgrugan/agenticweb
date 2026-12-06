# maps.nnva.gov

Public records and map data published by maps.nnva.gov in the United States: Leaf Collection Zones, Chesapeake Bay Preservation Area, Neighborhoods.

- **Category:** government
- **Website:** https://maps.nnva.gov/gis/rest/services
- **API:** https://maps.nnva.gov/gis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.nnva.gov

`government.usgis_maps_nnva_services.list` · `GET /services` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_nnva_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Leaf Collection Zones (maps.nnva.gov)

`government.usgis_maps_nnva_top1.get` · `GET /services/Operational/LeafCollectionZone/MapServer/0/query` · passed 3/3 live tests, ~95 ms

The leaf collection zones for the City of Newport News, Virginia.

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
  "action": "government.usgis_maps_nnva_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Chesapeake Bay Preservation Area (maps.nnva.gov)

`government.usgis_maps_nnva_top2.get` · `GET /services/Operational/CBPA/MapServer/0/query` · passed 3/3 live tests, ~1263 ms

The Chesapeake Bay Preservation Act and regulations require that a vegetated buffer no less than than 100 feet wide be located adjacent to and landward of all tidal shores, tidal wetlands, non-tidal wetlands connected by surface flow and contiguous to tidal wetlands or along water bodies with perenn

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
  "action": "government.usgis_maps_nnva_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Neighborhoods (maps.nnva.gov)

`government.usgis_maps_nnva_top3.get` · `GET /services/Operational/NeighborhoodNames/MapServer/0/query` · passed 3/3 live tests, ~1968 ms

Major neighborhood areas within the City of Newport News, Virginia.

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
  "action": "government.usgis_maps_nnva_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.nnva.gov.

