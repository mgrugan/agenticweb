# Federal Emergency Management Agency (FEMA)

Public records and map data published by Federal Emergency Management Agency (FEMA) in the United States: Flood Hazard Areas (DFIRM) - Statewide, Agricultural Land Use 2020, MMA Anthropocene.

- **Category:** government
- **Website:** https://geodata.hawaii.gov/arcgis/rest/services
- **API:** https://geodata.hawaii.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Emergency Management Agency (…

`government.usgis_geodata_hawaii_services.list` · `GET /services` · passed 3/3 live tests, ~72 ms

List the map data services published by Federal Emergency Management Agency (FEMA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geodata_hawaii_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Flood Hazard Areas (DFIRM) - Statewide (Federal Emergency Management Agency (…

`government.usgis_geodata_hawaii_top1.get` · `GET /services/Hazards/MapServer/26/query` · passed 3/3 live tests, ~77 ms

Flood Hazard Areas (DFIRMs) for the State of Hawaii as of October 2026.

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
  "action": "government.usgis_geodata_hawaii_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Agricultural Land Use 2020 (Federal Emergency Management Agency (FEMA))

`government.usgis_geodata_hawaii_top2.get` · `GET /services/LandUseLandCover/MapServer/20/query` · passed 3/3 live tests, ~65 ms

Agricultural Land Use 2020, published by Federal Emergency Management Agency (FEMA)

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
  "action": "government.usgis_geodata_hawaii_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MMA Anthropocene (Federal Emergency Management Agency (FEMA))

`government.usgis_geodata_hawaii_top3.get` · `GET /services/CoastalMarine/MapServer/1/query` · passed 3/3 live tests, ~73 ms

Marine Managed Areas as developed by the Anthropocene Instititute, 2016.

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
  "action": "government.usgis_geodata_hawaii_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geodata.hawaii.gov.

