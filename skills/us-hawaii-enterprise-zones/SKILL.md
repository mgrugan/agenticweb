# Hawaii Enterprise Zones

Hawaii state enterprise zone areas by county and island, with effective and expiry dates, for checking state tax incentive eligibility.

- **Category:** government
- **Website:** https://geoportal.hawaii.gov/
- **API:** https://geodata.hawaii.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Enterprise zones in a county

`government.us_hawaii_enterprise_tax_incentives.get` · `GET /arcgis/rest/services/BusinessEconomy/MapServer/4/query` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"county='MAUI COUNTY'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_hawaii_enterprise_tax_incentives.get",
  "inputs": {
    "where": "county='MAUI COUNTY'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://geoportal.hawaii.gov.

