# dnrmaps.wi.gov

Public records and map data published by dnrmaps.wi.gov in the United States: State Trail Segments, DNR Managed Properties, Great Lakes.

- **Category:** government
- **Website:** https://dnrmaps.wi.gov/arcgis/rest/services
- **API:** https://dnrmaps.wi.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by dnrmaps.wi.gov

`government.usgis_dnrmaps_wi_services.list` · `GET /services` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dnrmaps_wi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### State Trail Segments (dnrmaps.wi.gov)

`government.usgis_dnrmaps_wi_top1.get` · `GET /services/PR_TRAILS/PR_STATE_TRAILS_NETWORK_PLAN_WTM_Ext/MapServer/0/query` · passed 3/3 live tests, ~46 ms

This layer provides information on state trails in Wisconsin, segmenting trails when specific attributes change along the trail.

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
  "action": "government.usgis_dnrmaps_wi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DNR Managed Properties (dnrmaps.wi.gov)

`government.usgis_dnrmaps_wi_top2.get` · `GET /services/LF_DML/LF_AGOL_STAGING_WTM_Ext/MapServer/0/query` · passed 3/3 live tests, ~45 ms

This layer is derived from the DNR Managed Lands dataset, dissolved on PROP_CODE. This layer contains fee simple (DNR owned) land, DNR easement on private land and DNR lease on federal- and county-owned land. See metadata/data dictionary for interest (transaction type) classification.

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
  "action": "government.usgis_dnrmaps_wi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Great Lakes (dnrmaps.wi.gov)

`government.usgis_dnrmaps_wi_top3.get` · `GET /services/DW_Map_Cached/EN_SurfaceWater_WTM_Ext/MapServer/1/query` · passed 3/3 live tests, ~129 ms

A polygon representation of the Great Lakes and their shorelines.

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
  "action": "government.usgis_dnrmaps_wi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://dnrmaps.wi.gov.

