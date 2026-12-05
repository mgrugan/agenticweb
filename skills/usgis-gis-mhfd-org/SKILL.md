# gis.mhfd.org

Public records and map data published by gis.mhfd.org in the United States: Stream Management Corridors, Counties, DWR Dam Safety.

- **Category:** government
- **Website:** https://gis.mhfd.org/server/rest/services
- **API:** https://gis.mhfd.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.mhfd.org

`government.usgis_gis_mhfd_services.list` · `GET /services` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_mhfd_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Stream Management Corridors (gis.mhfd.org)

`government.usgis_gis_mhfd_top1.get` · `GET /services/Geomorphology/StreamManagementCorridors/FeatureServer/0/query` · passed 3/3 live tests, ~1136 ms

Stream Management Corridors (SMCs) are a polygon layer providing rough estimates of the space needed for a highly functional stream design and reduced maintenance expense within the Mile High Flood District (MHFD).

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
  "action": "government.usgis_gis_mhfd_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Counties (gis.mhfd.org)

`government.usgis_gis_mhfd_top2.get` · `GET /services/Boundaries/Counties/FeatureServer/0/query` · passed 3/3 live tests, ~787 ms

The seven Colorado counties served by Mile High Flood District (MHFD).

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
  "action": "government.usgis_gis_mhfd_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DWR Dam Safety (gis.mhfd.org)

`government.usgis_gis_mhfd_top3.get` · `GET /services/Hosted/DWR_DamSafety/FeatureServer/0/query` · passed 3/3 live tests, ~419 ms

This layer shows jurisdictional dams in Colorado and ranks their condition in a 3-tiered system from High Hazard to Low Hazard.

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
  "action": "government.usgis_gis_mhfd_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.mhfd.org.

