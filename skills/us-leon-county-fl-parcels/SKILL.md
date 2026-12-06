# Leon County, Florida Parcels

Leon County (Tallahassee) property appraiser parcels: owner, tax district, prior-year market, taxable value and taxes, and recent sale prices.

- **Category:** government
- **Website:** https://www.leoncountyfl.gov/
- **API:** https://intervector.leoncountyfl.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Leon County parcels

`government.us_leon_county_fl_pa_property_tax.get` · `GET /intervector/rest/services/MapServices/TLC_OverlayParnal_D_WM/MapServer/0/query` · passed 3/3 live tests, ~210 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"TAXID='1102200030000'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_leon_county_fl_pa_property_tax.get",
  "inputs": {
    "where": "TAXID='1102200030000'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.leoncountyfl.gov.

