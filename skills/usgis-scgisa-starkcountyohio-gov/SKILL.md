# scgisa.starkcountyohio.gov

Public records and map data published by scgisa.starkcountyohio.gov in the United States: Cities, Villages, and Townships, Plat Index, Stark County FEMA Flood Hazard Areas.

- **Category:** government
- **Website:** https://scgisa.starkcountyohio.gov/arcgis/rest/services
- **API:** https://scgisa.starkcountyohio.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by scgisa.starkcountyohio.gov

`government.usgis_scgisa_starkco_services.list` · `GET /services` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_scgisa_starkco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Cities, Villages, and Townships (scgisa.starkcountyohio.gov)

`government.usgis_scgisa_starkco_top1.get` · `GET /services/Auditor/CVTBoundaries/MapServer/0/query` · passed 3/3 live tests, ~493 ms

Boundaries for cities, villages, and townships in Stark County, Ohio.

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
  "action": "government.usgis_scgisa_starkco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Plat Index (scgisa.starkcountyohio.gov)

`government.usgis_scgisa_starkco_top2.get` · `GET /services/Auditor/PlatIndex/MapServer/0/query` · passed 3/3 live tests, ~71 ms

A polygon index of recorded plats and other mapped areas within Stark County, Ohio.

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
  "action": "government.usgis_scgisa_starkco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stark County FEMA Flood Hazard Areas (scgisa.starkcountyohio.gov)

`government.usgis_scgisa_starkco_top3.get` · `GET /services/EnvironmentalBaseData/FEMA_StarkCountyFloodHazardLayers/MapServer/0/query` · passed 3/3 live tests, ~389 ms

Flood hazard areas for the Flood Insurance Rate Map (FIRM) published by FEMA within Stark County, Ohio.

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
  "action": "government.usgis_scgisa_starkco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://scgisa.starkcountyohio.gov.

