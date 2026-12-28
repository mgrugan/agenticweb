# Milwaukee County Parcels

Milwaukee County parcels with property information: owner, address, assessed, land and improvement value, class and zoning.

- **Category:** government
- **Website:** https://data-mclio.hub.arcgis.com/
- **API:** https://lio.milwaukeecountywi.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Milwaukee County parcels

`government.us_milwaukee_county_property_tax.get` · `GET /arcgis/rest/services/PropertyInfo/Parcels_EagleView/MapServer/0/query` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"TAXKEY='0080002002'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_milwaukee_county_property_tax.get",
  "inputs": {
    "where": "TAXKEY='0080002002'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data-mclio.hub.arcgis.com.

