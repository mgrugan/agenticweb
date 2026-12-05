# ocgis.oconee.ga.us

Public records and map data published by ocgis.oconee.ga.us in the United States: OCGIS Portal Historic Zoning, OCGIS Portal City Limits.

- **Category:** government
- **Website:** https://ocgis.oconee.ga.us/server/rest/services
- **API:** https://ocgis.oconee.ga.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ocgis.oconee.ga.us

`government.usgis_ocgis_oconee_g_services.list` · `GET /services` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ocgis_oconee_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OCGIS Portal Historic Zoning (ocgis.oconee.ga.us)

`government.usgis_ocgis_oconee_g_top1.get` · `GET /services/Hosted/OCGIS_Historic_Zoning_Public/FeatureServer/1/query` · passed 3/3 live tests, ~62 ms

Historic zoning data for Oconee County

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
  "action": "government.usgis_ocgis_oconee_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OCGIS Portal City Limits (ocgis.oconee.ga.us)

`government.usgis_ocgis_oconee_g_top2.get` · `GET /services/Services_Public/OCGIS_Administrative_Boundaries_Public/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

Oconee County city limits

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
  "action": "government.usgis_ocgis_oconee_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://ocgis.oconee.ga.us.

