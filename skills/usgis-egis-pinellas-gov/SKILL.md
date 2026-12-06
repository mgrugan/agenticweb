# Pinellas County eGIS (727)582-3447 egis@pinellas.gov

Public records and map data published by Pinellas County eGIS (727)582-3447 egis@pinellas.gov in the United States: Parcels - Flood Detailed.

- **Category:** government
- **Website:** https://egis.pinellas.gov/gis/rest/services
- **API:** https://egis.pinellas.gov/gis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pinellas County eGIS (727)582-3447 eg…

`government.usgis_egis_pinellas_services.list` · `GET /services` · passed 3/3 live tests, ~272 ms

List the map data services published by Pinellas County eGIS (727)582-3447 egis@pinellas.gov

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_egis_pinellas_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels - Flood Detailed (Pinellas County eGIS (727)582-3447 egis@pinellas.gov)

`government.usgis_egis_pinellas_top1.get` · `GET /services/PublicWebGIS/Parcels/MapServer/0/query` · passed 3/3 live tests, ~164 ms

Parcels - Flood Detailed, published by Pinellas County eGIS (727)582-3447 egis@pinellas.gov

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
  "action": "government.usgis_egis_pinellas_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://egis.pinellas.gov.

