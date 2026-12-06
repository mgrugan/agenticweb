# Spokane County Assessors Office

Public records and map data published by Spokane County Assessors Office in the United States: Mobile Home Parcels, Surficial Geology - WRIA 55.

- **Category:** government
- **Website:** https://gismo.spokanecounty.org/arcgis/rest/services
- **API:** https://gismo.spokanecounty.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Spokane County Assessors Office

`government.usgis_gismo_spokanec_services.list` · `GET /services` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gismo_spokanec_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Mobile Home Parcels (Spokane County Assessors Office)

`government.usgis_gismo_spokanec_top1.get` · `GET /services/OpenData/Property/MapServer/0/query` · passed 3/3 live tests, ~114 ms

Mobile homes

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
  "action": "government.usgis_gismo_spokanec_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gismo.spokanecounty.org.

## Not used

- `/services/WaterResources/WRIA55_LittleSpokane/MapServer/0/query`: failed live test: timeout

