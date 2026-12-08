# Boston Property Assessment

City of Boston assessing records for fiscal year 2026: owner, address, land use, land, building and total assessed value and gross tax.

- **Category:** government
- **Website:** https://www.boston.gov/departments/assessing
- **API:** https://gisportal.boston.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Boston property assessments

`government.us_boston_property_a_property_tax.get` · `GET /arcgis/rest/services/Assessing/PROPERTY_ASSESSMENT_PARCEL_JOIN_FY26/MapServer/0/query` · passed 3/3 live tests, ~2361 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"pid='0100001000'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_boston_property_a_property_tax.get",
  "inputs": {
    "where": "pid='0100001000'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.boston.gov.
Forms found: 6 (0 search).

