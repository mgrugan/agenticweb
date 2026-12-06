# Sonoma County Parcels

Sonoma County assessor parcels: assessment number, tax rate area, taxability, use code, situs address and land size.

- **Category:** government
- **Website:** https://gis-sonomacounty.hub.arcgis.com/
- **API:** https://socogis.sonomacounty.ca.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Sonoma County parcels

`government.us_sonoma_county_par_property_tax.get` · `GET /map/rest/services/CRAPublic/ParcelsPublic/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"APN='001-011-004'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_sonoma_county_par_property_tax.get",
  "inputs": {
    "where": "APN='001-011-004'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://gis-sonomacounty.hub.arcgis.com.

