# Atlanta Tax Parcels

City of Atlanta tax parcels: owner, site address, tax district, class, land value, total and improvement appraisal and assessed values.

- **Category:** government
- **Website:** https://dpcd-coaplangis.opendata.arcgis.com/
- **API:** https://gis.atlantaga.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Atlanta tax parcels

`government.us_atlanta_tax_parce_property_tax.get` · `GET /dpcd/rest/services/AdministrativeArea/TaxParcel/MapServer/0/query` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PARCELID='15 203 03 122'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_atlanta_tax_parce_property_tax.get",
  "inputs": {
    "where": "PARCELID='15 203 03 122'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://dpcd-coaplangis.opendata.arcgis.com.

