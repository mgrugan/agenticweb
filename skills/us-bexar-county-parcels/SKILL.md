# Bexar County, Texas Parcels

Bexar County (San Antonio) appraisal parcels: owner, situs, land, improvement and total value, taxing units and exemptions.

- **Category:** government
- **Website:** https://www.bexar.org/
- **API:** https://maps.bexar.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Bexar County parcels

`government.us_bexar_county_parc_property_tax.get` · `GET /arcgis/rest/services/Parcels/MapServer/0/query` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PropID=344800"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_bexar_county_parc_property_tax.get",
  "inputs": {
    "where": "PropID=344800",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.bexar.org.

