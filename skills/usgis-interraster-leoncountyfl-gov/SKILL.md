# interraster.leoncountyfl.gov

Public records and map data published by interraster.leoncountyfl.gov in the United States: Special Development Zones, Drainage Boundaries Maintained - Catchments, Physiographic Regions.

- **Category:** government
- **Website:** https://interraster.leoncountyfl.gov/interraster/rest/services
- **API:** https://interraster.leoncountyfl.gov/interraster/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by interraster.leoncountyfl.gov

`government.usgis_interraster_le_services.list` · `GET /services` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_interraster_le_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Special Development Zones (interraster.leoncountyfl.gov)

`government.usgis_interraster_le_top1.get` · `GET /services/MapServices/TLC_OverlaySpecDevZones_Simple_D_WM/MapServer/0/query` · passed 3/3 live tests, ~140 ms

Special Development Zones for Tallahassee and Leon County Florida as Described in Chapter 10, Leon County Code of Laws.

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
  "action": "government.usgis_interraster_le_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Physiographic Regions (interraster.leoncountyfl.gov)

`government.usgis_interraster_le_top3.get` · `GET /services/MapServices/TLC_OverlayPhysiography_D_WM/MapServer/0/query` · passed 3/3 live tests, ~108 ms

This polygon feature layer displays detailed physiographic regions showing distinct natural landform areas within Leon County and Tallahassee, Florida for environmental and planning applications.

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
  "action": "government.usgis_interraster_le_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://interraster.leoncountyfl.gov.

## Not used

- `/services/MapServices/TLC_OverlayDrainageFeatures_HydroCorrected_Maintained_D_WM/MapServer/0/query`: failed live test: site returned an error

