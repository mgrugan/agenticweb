# gispublic.councilbluffs-ia.gov

Public records and map data published by gispublic.councilbluffs-ia.gov in the United States: eplRdClsr FeatSvc, PbServicePublic FeatSvc, cbZoningDistricts Public.

- **Category:** government
- **Website:** https://gispublic.councilbluffs-ia.gov/publicserver/rest/services
- **API:** https://gispublic.councilbluffs-ia.gov/publicserver/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gispublic.councilbluffs-ia.gov

`government.usgis_gispublic_coun_services.list` · `GET /services` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gispublic_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EplRdClsr FeatSvc (gispublic.councilbluffs-ia.gov)

`government.usgis_gispublic_coun_top1.get` · `GET /services/PublicWorks_Public/eplRdClsr_FeatSvc/FeatureServer/0/query` · passed 3/3 live tests, ~420 ms

MAPX / Map Service for Road Closure Features for the City of Council Bluffs, Iowa.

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
  "action": "government.usgis_gispublic_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PbServicePublic FeatSvc (gispublic.councilbluffs-ia.gov)

`government.usgis_gispublic_coun_top2.get` · `GET /services/WaterWorks_Public/PbServicePublic_FeatSvc/FeatureServer/0/query` · passed 3/3 live tests, ~471 ms

MAPX / Map Service for Water Service Material Features for the City of Council Bluffs, Iowa.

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
  "action": "government.usgis_gispublic_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CbZoningDistricts Public (gispublic.councilbluffs-ia.gov)

`government.usgis_gispublic_coun_top3.get` · `GET /services/CommDev_Public/cbZoningDistricts_Public/FeatureServer/0/query` · passed 3/3 live tests, ~689 ms

MAPX / Map Service for Zoning District Features for the City of Council Bluffs, Iowa.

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
  "action": "government.usgis_gispublic_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gispublic.councilbluffs-ia.gov.

