# Clark County, Nevada Assessor Land Values

Clark County (Las Vegas) assessor land valuation by parcel: acres, unit price, land type and adjusted unit price.

- **Category:** government
- **Website:** https://www.clarkcountynv.gov/government/assessor/
- **API:** https://maps.clarkcountynv.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Assessor land value lines for a parcel

`government.us_clark_county_nv_l_property_tax.get` · `GET /arcgis/rest/services/Assessor/LandApp/MapServer/0/query` · passed 3/3 live tests, ~595 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"APN='16302601006'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_clark_county_nv_l_property_tax.get",
  "inputs": {
    "where": "APN='16302601006'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.clarkcountynv.gov.

