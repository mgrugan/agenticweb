# Onslow County GIS Department

Public records and map data published by Onslow County GIS Department in the United States: Fire ISO Zones, Parcels - Full Data, County Centerlines.

- **Category:** government
- **Website:** https://gismaps.onslowcountync.gov/server/rest/services
- **API:** https://gismaps.onslowcountync.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Onslow County GIS Department

`government.usgis_gismaps_onslow_services.list` · `GET /services` · passed 3/3 live tests, ~89 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gismaps_onslow_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fire ISO Zones (Onslow County GIS Department)

`government.usgis_gismaps_onslow_top1.get` · `GET /services/FIRE/Fire_ISO_Response_District_Map/MapServer/0/query` · passed 3/3 live tests, ~121 ms

This Fire ISO data was developed to support public agencies and the general public in locating ISO information for Onslow County, NC.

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
  "action": "government.usgis_gismaps_onslow_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels - Full Data (Onslow County GIS Department)

`government.usgis_gismaps_onslow_top2.get` · `GET /services/WEB_PUBLICATIONS/County_Map_Layers/MapServer/0/query` · passed 3/3 live tests, ~122 ms

Parcels in Onslow County with property related information and links to tax records.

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
  "action": "government.usgis_gismaps_onslow_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Centerlines (Onslow County GIS Department)

`government.usgis_gismaps_onslow_top3.get` · `GET /services/WEB_PUBLICATIONS/County_streets/MapServer/0/query` · passed 3/3 live tests, ~223 ms

This dataset was developed to support the general public in locating street data for Onslow County, NC.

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
  "action": "government.usgis_gismaps_onslow_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gismaps.onslowcountync.gov.

