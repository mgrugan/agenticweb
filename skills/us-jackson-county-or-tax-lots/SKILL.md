# Jackson County, Oregon Tax Lots

Jackson County (Medford) tax lots: owner, site address, property class, tax code, real market land and improvement value and assessed values.

- **Category:** government
- **Website:** https://gis.jacksoncountyor.gov/
- **API:** https://spatial.jacksoncountyor.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Jackson County tax lots

`government.us_jackson_county_or_property_tax.get` · `GET /arcgis/rest/services/OpenData/ReferenceData/MapServer/3/query` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"ACCOUNT=10212750"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_jackson_county_or_property_tax.get",
  "inputs": {
    "where": "ACCOUNT=10212750",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://gis.jacksoncountyor.gov.

