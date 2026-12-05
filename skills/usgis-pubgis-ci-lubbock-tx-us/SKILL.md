# pubgis.ci.lubbock.tx.us

Public records and map data published by pubgis.ci.lubbock.tx.us in the United States: Crime Map, Child Safety Zones (from Pub).

- **Category:** government
- **Website:** https://pubgis.ci.lubbock.tx.us/server/rest/services
- **API:** https://pubgis.ci.lubbock.tx.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by pubgis.ci.lubbock.tx.us

`government.usgis_pubgis_ci_lubb_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pubgis_ci_lubb_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Crime Map (pubgis.ci.lubbock.tx.us)

`government.usgis_pubgis_ci_lubb_top1.get` · `GET /services/Police/Crime_Map/FeatureServer/0/query` · passed 3/3 live tests, ~224 ms

Crime Map, published by pubgis.ci.lubbock.tx.us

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
  "action": "government.usgis_pubgis_ci_lubb_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Child Safety Zones (from Pub) (pubgis.ci.lubbock.tx.us)

`government.usgis_pubgis_ci_lubb_top2.get` · `GET /services/Police/Child_Safety_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~240 ms

Child safety zones.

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
  "action": "government.usgis_pubgis_ci_lubb_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://pubgis.ci.lubbock.tx.us.

