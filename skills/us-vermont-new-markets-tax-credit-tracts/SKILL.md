# Vermont New Markets Tax Credit Tracts

Vermont census tracts with New Markets Tax Credit eligibility, poverty rate, median family income ratio and unemployment rate.

- **Category:** government
- **Website:** https://accd.vermont.gov/
- **API:** https://anrmaps.vermont.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### New Markets Tax Credit status of a Vermont tract

`government.us_vermont_new_marke_tax_incentives.get` · `GET /arcgis/rest/services/map_services/ACCD_OpenData/MapServer/23/query` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"GEOID20='50027966000'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_vermont_new_marke_tax_incentives.get",
  "inputs": {
    "where": "GEOID20='50027966000'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://accd.vermont.gov.
Forms found: 6 (6 search).

