# public.gis.lacounty.gov

Public records and map data published by public.gis.lacounty.gov in the United States: Recreation Centers (City of LA), LA County Unincorporated Boundaries, LA County Service Planning Area (2012).

- **Category:** government
- **Website:** https://public.gis.lacounty.gov/public/rest/services
- **API:** https://public.gis.lacounty.gov/public/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by public.gis.lacounty.gov

`government.usgis_public_gis_lac_services.list` · `GET /services` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_public_gis_lac_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Recreation Centers (City of LA) (public.gis.lacounty.gov)

`government.usgis_public_gis_lac_top1.get` · `GET /services/LACounty_Dynamic/LMS_Data_Public/MapServer/1/query` · passed 3/3 live tests, ~318 ms

All recreation centers owned by the City of Los Angeles Department of Recreation and Parks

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
  "action": "government.usgis_public_gis_lac_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LA County Unincorporated Boundaries (public.gis.lacounty.gov)

`government.usgis_public_gis_lac_top2.get` · `GET /services/LACounty_Dynamic/Political_Boundaries/MapServer/27/query` · passed 3/3 live tests, ~162 ms

Unincorporated areas in the County of Los Angeles. These areas are maintained by Los Angeles County and have not been annexed by any cities.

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
  "action": "government.usgis_public_gis_lac_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LA County Service Planning Area (2012) (public.gis.lacounty.gov)

`government.usgis_public_gis_lac_top3.get` · `GET /services/LACounty_Dynamic/Administrative_Boundaries/MapServer/24/query` · passed 3/3 live tests, ~250 ms

Department of Public Health (DPH) Service Planning Area (SPA) boundaries.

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
  "action": "government.usgis_public_gis_lac_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://public.gis.lacounty.gov.

