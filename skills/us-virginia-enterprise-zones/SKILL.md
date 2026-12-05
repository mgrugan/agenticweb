# Virginia Enterprise Zones

Virginia Economic Development Partnership list of enterprise zones by locality, with designation and expiry dates, for state grant and incentive checks.

- **Category:** government
- **Website:** https://www.vedp.org/
- **API:** https://maps.vedp.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Enterprise zones in a Virginia locality

`government.us_virginia_enterpri_tax_incentives.get` · `GET /arcgis/rest/services/OpenData/OpenDataLayers/MapServer/3/query` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"FIPS='51595'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_virginia_enterpri_tax_incentives.get",
  "inputs": {
    "where": "FIPS='51595'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.vedp.org.
Forms found: 10 (6 search).

