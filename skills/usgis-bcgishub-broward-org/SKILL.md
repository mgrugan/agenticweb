# BCGIS

Public records and map data published by BCGIS in the United States: Broward County Streets, Broward County GIS Address Points, Broward County Hospitals.

- **Category:** government
- **Website:** https://bcgishub.broward.org/server/rest/services
- **API:** https://bcgishub.broward.org/server/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BCGIS

`government.usgis_bcgishub_browa_services.list` · `GET /services` · passed 3/3 live tests, ~226 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bcgishub_browa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Broward County Streets (BCGIS)

`government.usgis_bcgishub_browa_top1.get` · `GET /services/GeoHubDownloads/Broward_County_Streets/FeatureServer/0/query` · passed 3/3 live tests, ~235 ms

A catalog of street arcs, ranges, names. Utilized for the determination and geocoding for assignment of addresses.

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
  "action": "government.usgis_bcgishub_browa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Broward County GIS Address Points (BCGIS)

`government.usgis_bcgishub_browa_top2.get` · `GET /services/GeoHubDownloads/GISAddressPoints/FeatureServer/0/query` · passed 3/3 live tests, ~284 ms

Master address list from municipalities and Broward Municipal Services District that is maintained by GIS Core group for Broward County and supported by BCPA.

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
  "action": "government.usgis_bcgishub_browa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Broward County Hospitals (BCGIS)

`government.usgis_bcgishub_browa_top3.get` · `GET /services/GeoHubDownloads/Broward_County_Hospitals/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

Locations of all Broward County's major health facilities.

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
  "action": "government.usgis_bcgishub_browa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://bcgishub.broward.org.

